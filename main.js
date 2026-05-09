/* =============================================
   PAWS AND PASTRIES BY MIA — main.js
   =============================================
   Contenido:
   1. Hamburger Menu
   2. Navbar scroll + Sección activa
   3. Chispitas de dulces (Sprinkles Canvas)
   ============================================= */


/* ----------------------------------------
   1. HAMBURGER MENU
---------------------------------------- */
var btn     = document.getElementById('hamburgerBtn');
var menu    = document.getElementById('navMenu');
var overlay = document.getElementById('navOverlay');

function openMenu() {
  btn.setAttribute('aria-expanded', 'true');
  btn.classList.add('is-active');
  menu.classList.add('is-open');
  overlay.classList.add('is-visible');
  document.body.classList.add('menu-open');
}

function closeMenu() {
  btn.setAttribute('aria-expanded', 'false');
  btn.classList.remove('is-active');
  menu.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  document.body.classList.remove('menu-open');
}

btn.addEventListener('click', function () {
  var isOpen = btn.getAttribute('aria-expanded') === 'true';
  if (isOpen) { closeMenu(); } else { openMenu(); }
});

/* Cerrar con tecla Escape */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' || e.keyCode === 27) { closeMenu(); }
});


/* ----------------------------------------
   2. NAVBAR SCROLL + SECCIÓN ACTIVA
---------------------------------------- */
var navbar   = document.querySelector('.navbar');
var navLinks = document.querySelectorAll('.nav-link');
var sections = document.querySelectorAll('section[id], header[id]');

/* Sombra al hacer scroll */
window.addEventListener('scroll', function () {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* IntersectionObserver: detecta qué sección está visible */
var observerOptions = {
  root: null,
  rootMargin: '-50% 0px -50% 0px', /* activa cuando la sección cruza el centro de pantalla */
  threshold: 0
};

var sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      var activeId = entry.target.getAttribute('id');
      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + activeId) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(function (section) {
  sectionObserver.observe(section);
});


/* ----------------------------------------
   3. CHISPITAS DE DULCES (SPRINKLES) — CANVAS
---------------------------------------- */
var canvas = document.getElementById('sprinklesCanvas');
var ctx    = canvas.getContext('2d');

/* Colores típicos de sprinkles de repostería */
var sprinkleColors = [
  '#F4A7B9', /* rosa claro  */
  '#C2607A', /* rosa oscuro */
  '#FF6B6B', /* rojo        */
  '#FFD93D', /* amarillo    */
  '#6BCB77', /* verde       */
  '#4D96FF', /* azul        */
  '#FF922B', /* naranja     */
  '#CC5DE8', /* morado      */
  '#FFFFFF'  /* blanco      */
];

var sprinkles    = [];
var NUM_SPRINKLES = 65;

/* Ajusta el canvas al tamaño de la ventana */
function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });

/* Crea una chispita con propiedades aleatorias */
function createSprinkle() {
  var color = sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)];
  return {
    x:       Math.random() * window.innerWidth,
    y:       -20 - Math.random() * 200,      /* empieza arriba de la pantalla */
    length:  8  + Math.random() * 10,        /* largo del palito               */
    width:   3  + Math.random() * 2,         /* grosor                         */
    angle:   Math.random() * Math.PI * 2,    /* ángulo inicial                 */
    spin:    (Math.random() - 0.5) * 0.08,   /* velocidad de rotación          */
    speedY:  1.2 + Math.random() * 2,        /* velocidad de caída             */
    speedX:  (Math.random() - 0.5) * 0.8,   /* deriva lateral suave           */
    color:   color,
    opacity: 0.7 + Math.random() * 0.3
  };
}

/* Inicializa las chispitas distribuidas en pantalla desde el inicio */
for (var i = 0; i < NUM_SPRINKLES; i++) {
  var s = createSprinkle();
  s.y = Math.random() * window.innerHeight;
  sprinkles.push(s);
}

/* Loop de animación */
function animateSprinkles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  sprinkles.forEach(function (s) {
    /* Mover */
    s.y     += s.speedY;
    s.x     += s.speedX;
    s.angle += s.spin;

    /* Si sale por abajo, renace arriba con nuevas propiedades */
    if (s.y > canvas.height + 20) {
      var fresh = createSprinkle();
      s.x      = fresh.x;
      s.y      = fresh.y;
      s.length = fresh.length;
      s.width  = fresh.width;
      s.angle  = fresh.angle;
      s.spin   = fresh.spin;
      s.speedY = fresh.speedY;
      s.speedX = fresh.speedX;
      s.color  = fresh.color;
      s.opacity= fresh.opacity;
    }

    /* Dibujar el palito (sprinkle) */
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);
    ctx.globalAlpha = s.opacity;
    ctx.strokeStyle = s.color;
    ctx.lineWidth   = s.width;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    ctx.moveTo(-s.length / 2, 0);
    ctx.lineTo( s.length / 2, 0);
    ctx.stroke();
    ctx.restore();
  });

  requestAnimationFrame(animateSprinkles);
}

/* Solo animar si el usuario no prefiere movimiento reducido */
var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  animateSprinkles();
} else {
  canvas.style.display = 'none';
}