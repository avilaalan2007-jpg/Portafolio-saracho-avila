const reducirMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Marca en el menú la sección visible
const enlaces = document.querySelectorAll('nav a');
const secciones = [...enlaces].map(a => document.querySelector(a.getAttribute('href')));
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + entrada.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secciones.forEach(s => s && observador.observe(s));

// ===== Idioma (ES / EN / FR) =====
// El español es el texto escrito en index.html. Aquí solo van el inglés y el francés.
// Para cambiar una traducción, edita el texto de la derecha.
const TRADUCCIONES = {
  en: {
    nav_aria: 'Main menu', menu_abrir: 'Open menu', menu_cerrar: 'Close menu', menu_txt: 'Menu', idioma_aria: 'Language', nav_inicio: 'Home', nav_sobre: 'About me', nav_ia: 'AI', nav_proyectos: 'Projects', nav_cert: 'Certificates', nav_idiomas: 'Languages', nav_contacto: 'Contact',
    foto_alt: 'My photo',
    subtitulo: 'Systems Engineering student | Design and front-end',
    ver_proyectos: 'View projects',
    sobre_p1: 'Systems Engineering student with knowledge of programming, web development, databases, computer maintenance and technology tools.',
    sobre_p2: 'I have work experience as a graphic designer for an independent company, creating designs and visual content according to the needs of each project.',
    tec_aria: 'Technologies I use',
    ia_titulo: 'AI skills',
    ia_p: 'I use AI models to help me code, design, research and solve problems faster.',
    p1_titulo: 'Academic Tutoring',
    p1_desc: 'Website to manage academic tutoring sessions. My role was design.',
    p2_desc: 'Online store for motorcycle riders’ gear, built with HTML, CSS and JavaScript.',
    ver: 'View',
    cert_titulo: 'Certificates',
    cert_p: 'Courses completed through Cisco Networking Academy at Universidad Politécnica de Sinaloa.',
    cert_ampliar: 'Enlarge certificate',
    visor_cerrar: 'Close',
    idiomas_titulo: 'Languages',
    nivel_nativo: 'Native', nivel_intermedio: 'Intermediate', nivel_principiante: 'Beginner',
    contacto_p: 'Have a project in mind? Write to me.',
    correo_aria: 'Email',
    cv: 'Download CV',
    tema_oscuro: 'Switch to dark mode', tema_claro: 'Switch to light mode'
  },
  fr: {
    nav_aria: 'Menu principal', menu_abrir: 'Ouvrir le menu', menu_cerrar: 'Fermer le menu', menu_txt: 'Menu', idioma_aria: 'Langue', nav_inicio: 'Accueil', nav_sobre: 'À propos', nav_ia: 'IA', nav_proyectos: 'Projets', nav_cert: 'Certificats', nav_idiomas: 'Langues', nav_contacto: 'Contact',
    foto_alt: 'Ma photo',
    subtitulo: 'Étudiant en ingénierie des systèmes | Design et front-end',
    ver_proyectos: 'Voir les projets',
    sobre_p1: 'Étudiant en ingénierie des systèmes, avec des connaissances en programmation, développement web, bases de données, maintenance d’équipements informatiques et outils technologiques.',
    sobre_p2: 'J’ai une expérience professionnelle en tant que graphiste pour une entreprise indépendante, où je créais des designs et des contenus visuels selon les besoins de chaque projet.',
    tec_aria: 'Technologies que j’utilise',
    ia_titulo: 'Compétences en IA',
    ia_p: 'J’utilise des modèles d’IA pour coder, concevoir, rechercher et résoudre des problèmes plus vite.',
    p1_titulo: 'Tutorat académique',
    p1_desc: 'Site de gestion de tutorats académiques. Mon rôle était la conception.',
    p2_desc: 'Boutique en ligne d’équipements pour motards, créée avec HTML, CSS et JavaScript.',
    ver: 'Voir',
    cert_titulo: 'Certificats',
    cert_p: 'Cours terminés via Cisco Networking Academy, à l’Universidad Politécnica de Sinaloa.',
    cert_ampliar: 'Agrandir le certificat',
    visor_cerrar: 'Fermer',
    idiomas_titulo: 'Langues',
    nivel_nativo: 'Natif', nivel_intermedio: 'Intermédiaire', nivel_principiante: 'Débutant',
    contacto_p: 'Un projet en tête ? Écrivez-moi.',
    correo_aria: 'E-mail',
    cv: 'Télécharger le CV',
    tema_oscuro: 'Passer en mode sombre', tema_claro: 'Passer en mode clair'
  }
};
const TEMA_ES = { tema_oscuro: 'Cambiar a modo oscuro', tema_claro: 'Cambiar a modo claro' };

const original = {};
document.querySelectorAll('[data-i18n]').forEach(el => { original[el.dataset.i18n] = el.textContent.trim(); });
[['i18nAria','aria-label'],['i18nAlt','alt'],['i18nTitle','title']].forEach(([d, attr]) => {
  document.querySelectorAll('[data-' + d.replace(/[A-Z]/g, m => '-' + m.toLowerCase()) + ']').forEach(el => {
    original[el.dataset[d]] = el.getAttribute(attr);
  });
});
const textoIdioma = (lang, k) => (lang === 'es' ? (original[k] ?? TEMA_ES[k]) : TRADUCCIONES[lang][k]);

const botonTema = document.getElementById('tema');
let idioma = 'es';

// Fechas de los certificados en el idioma elegido
function formatearFechas(lang) {
  document.querySelectorAll('time[data-fecha]').forEach(t => {
    const [a, m, d] = t.dataset.fecha.split('-').map(Number);
    t.textContent = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(a, m - 1, d));
  });
}

function aplicarIdioma(lang) {
  idioma = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = textoIdioma(lang, el.dataset.i18n); });
  [['i18nAria','aria-label'],['i18nAlt','alt'],['i18nTitle','title']].forEach(([d, attr]) => {
    document.querySelectorAll('[data-' + d.replace(/[A-Z]/g, m => '-' + m.toLowerCase()) + ']').forEach(el => {
      el.setAttribute(attr, textoIdioma(lang, el.dataset[d]));
    });
  });
  document.querySelectorAll('.btn-idioma').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.getElementById('idioma-actual').textContent = lang.toUpperCase();
  cerrarMenuIdioma();
  formatearFechas(lang);
  actualizarBotonTema();
  try { localStorage.setItem('idioma', lang); } catch (e) {}
}

document.querySelectorAll('.btn-idioma').forEach(b => b.addEventListener('click', () => aplicarIdioma(b.dataset.lang)));

// ===== Menú desplegable de idioma =====
const idiomaBtn = document.getElementById('idioma-btn');
const idiomaLista = document.getElementById('idioma-lista');
function cerrarMenuIdioma() {
  idiomaLista.hidden = true;
  idiomaBtn.setAttribute('aria-expanded', 'false');
}
function abrirMenuIdioma() {
  // El menú es "fixed" dentro del header (que tiene blur), así que se ubica respecto al header
  const h = document.querySelector('header').getBoundingClientRect();
  const b = idiomaBtn.getBoundingClientRect();
  idiomaLista.hidden = false;
  const ancho = idiomaLista.offsetWidth;
  const izq = Math.max(8, Math.min(b.left, innerWidth - ancho - 8));
  idiomaLista.style.top = (b.bottom - h.top + 8) + 'px';
  idiomaLista.style.left = (izq - h.left) + 'px';
  idiomaBtn.setAttribute('aria-expanded', 'true');
  (idiomaLista.querySelector('[aria-pressed="true"]') || idiomaLista.firstElementChild).focus();
}
idiomaBtn.addEventListener('click', () => (idiomaLista.hidden ? abrirMenuIdioma() : cerrarMenuIdioma()));
document.addEventListener('click', e => { if (!e.target.closest('.idioma-menu')) cerrarMenuIdioma(); });
document.addEventListener('keydown', e => {
  if (idiomaLista.hidden) return;
  if (e.key === 'Escape') { cerrarMenuIdioma(); idiomaBtn.focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const ops = [...idiomaLista.querySelectorAll('.btn-idioma')];
    const i = ops.indexOf(document.activeElement);
    ops[(i + (e.key === 'ArrowDown' ? 1 : -1) + ops.length) % ops.length].focus();
  }
});
// El menú va pegado al header (que es sticky), así que no hace falta cerrarlo al hacer scroll.
// Solo se cierra si cambia el ANCHO de la ventana (en celular la barra del navegador cambia el alto al hacer scroll).
let anchoPrevio = innerWidth;
addEventListener('resize', () => { if (innerWidth !== anchoPrevio) { anchoPrevio = innerWidth; cerrarMenuIdioma(); } });

// ===== Modo oscuro (por defecto) / claro =====
const esOscuro = () => document.documentElement.dataset.tema !== 'claro';
function actualizarBotonTema() {
  const k = esOscuro() ? 'tema_claro' : 'tema_oscuro';
  botonTema.setAttribute('aria-label', textoIdioma(idioma, k));
  botonTema.title = textoIdioma(idioma, k);
}
botonTema.addEventListener('click', () => {
  if (esOscuro()) document.documentElement.dataset.tema = 'claro';
  else delete document.documentElement.dataset.tema;
  try { localStorage.setItem('tema', esOscuro() ? 'oscuro' : 'claro'); } catch (e) {}
  actualizarBotonTema();
});

// Restaurar idioma guardado
try {
  const guardado = localStorage.getItem('idioma');
  if (guardado && guardado !== 'es' && TRADUCCIONES[guardado]) aplicarIdioma(guardado);
} catch (e) {}
formatearFechas(idioma);
actualizarBotonTema();

// ===== Título: cada letra entra con golpe =====
document.querySelectorAll('#titulo .palabra').forEach((palabra, p, todas) => {
  const texto = palabra.textContent;
  palabra.textContent = '';
  const previas = [...todas].slice(0, p).reduce((n, w) => n + w.dataset.n * 1, 0);
  palabra.dataset.n = texto.length;
  [...texto].forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'letra';
    s.setAttribute('aria-hidden', 'true');
    s.style.setProperty('--i', previas + i);
    s.textContent = ch;
    palabra.appendChild(s);
  });
});

// ===== Fondo: código difuminado =====
const BLOQUES_CODIGO = [
`const portafolio = {
  nombre: "Alan Saracho",
  rol: "Front-end + diseño",
  ia: ["ChatGPT", "Claude", "Gemini"],
};

function saludar(visita) {
  return \`Hola \${visita}, bienvenido\`;
}`,
`#include <stdio.h>

int main(void) {
  int i;
  for (i = 0; i < 10; i++) {
    printf("Nivel %d\\n", i);
  }
  return 0;
}`,
`.titulo {
  text-shadow: 4px 4px 0 #ff2d3d;
  animation: glitch 6s infinite;
}

@keyframes glitch {
  91% { transform: skewX(-8deg); }
  93% { transform: skewX(6deg); }
}`,
`<section id="proyectos">
  <article class="proyecto">
    <h3>Motozone</h3>
    <a href="#">Ver</a>
  </article>
</section>`,
`SELECT nombre, nivel
FROM idiomas
WHERE nivel >= 2
ORDER BY nivel DESC;`,
`router> enable
router# configure terminal
router(config)# interface g0/0
router(config-if)# ip address 192.168.1.1 255.255.255.0
router(config-if)# no shutdown`,
`document.querySelectorAll(".cert")
  .forEach((c) => {
    c.addEventListener("click", abrir);
  });

const ok = await fetch("/api/ia");
console.log(await ok.json());`,
`class Asesoria {
  constructor(alumno, materia) {
    this.alumno = alumno;
    this.materia = materia;
  }
  agendar(fecha) { /* ... */ }
}`
];
(function construirCodigo() {
  const columnas = document.querySelectorAll('.fondo-codigo pre');
  columnas.forEach((pre, i) => {
    const orden = BLOQUES_CODIGO.slice(i * 2).concat(BLOQUES_CODIGO.slice(0, i * 2));
    const bloque = orden.join('\n\n') + '\n\n';
    pre.textContent = bloque + bloque; // se repite para que el bucle no se note
  });
})();

// ===== Barra de progreso del scroll =====
const barra = document.querySelector('.progreso');
function progresoScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  barra.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')';
}
addEventListener('scroll', progresoScroll, { passive: true });
progresoScroll();

// ===== Medidores de idiomas =====
document.querySelectorAll('.medidor').forEach(m => {
  const nivel = Number(m.dataset.nivel);
  for (let k = 0; k < 10; k++) {
    const i = document.createElement('i');
    if (k < nivel) i.className = 'on';
    i.style.setProperty('--k', k);
    m.appendChild(i);
  }
});

// ===== Entradas al hacer scroll =====
document.querySelectorAll('[data-escalona]').forEach(c => {
  [...c.children].forEach((el, i) => el.style.setProperty('--d', (i * 0.1) + 's'));
});
const revelables = document.querySelectorAll('[data-rev]');
if (reducirMovimiento) {
  revelables.forEach(el => el.classList.add('visto'));
} else {
  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('visto');
      io.unobserve(el);
      const retraso = parseFloat(el.style.getPropertyValue('--d')) || 0;
      // Al terminar la entrada se libera el elemento para que use sus propias transiciones (inclinación, hover)
      setTimeout(() => el.removeAttribute('data-rev'), (retraso + 1.2) * 1000);
    });
  }, { threshold: 0.15 });
  revelables.forEach(el => io.observe(el));
}

// ===== Inclinación 3D con el mouse =====
if (!reducirMovimiento && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.inclina').forEach(el => {
    el.addEventListener('pointermove', ev => {
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', (x * 14) + 'deg');
      el.style.setProperty('--rx', (-y * 14) + 'deg');
    });
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--ry');
      el.style.removeProperty('--rx');
    });
  });
}

// ===== Visor de certificados =====
const visor = document.getElementById('visor');
const visorImg = document.getElementById('visor-img');
document.querySelectorAll('.cert').forEach(c => {
  c.addEventListener('click', () => {
    const img = c.querySelector('img');
    if (!img) return;
    visorImg.src = img.currentSrc || img.src;
    visorImg.alt = c.querySelector('strong').textContent;
    visor.showModal();
  });
});
visor.querySelector('.visor-cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });

// ===== Menú hamburguesa (celular) =====
const menuBtn = document.getElementById('menu-toggle');
const menuLista = document.getElementById('enlaces');
function menuAbierto() { return menuLista.classList.contains('abierto'); }
function ponerMenu(abrir) {
  menuLista.classList.toggle('abierto', abrir);
  menuBtn.setAttribute('aria-expanded', String(abrir));
  const k = abrir ? 'menu_cerrar' : 'menu_abrir';
  menuBtn.setAttribute('aria-label', idioma === 'es' ? (abrir ? 'Cerrar menú' : 'Abrir menú') : TRADUCCIONES[idioma][k]);
}
menuBtn.addEventListener('click', () => { cerrarMenuIdioma(); ponerMenu(!menuAbierto()); });
menuLista.querySelectorAll('a').forEach(a => a.addEventListener('click', () => ponerMenu(false)));
document.addEventListener('click', e => { if (menuAbierto() && !e.target.closest('nav')) ponerMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuAbierto()) { ponerMenu(false); menuBtn.focus(); } });
matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) ponerMenu(false); });
idiomaBtn.addEventListener('click', () => { if (menuAbierto()) ponerMenu(false); });
