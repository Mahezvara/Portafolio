const textos = [
  "¡Hola! Soy Miguel Hernández",
  "Hello! I am Miguel Hernández",
];

let i = 0, j = 0, borrando = false, speed = 60;
const elemento = document.getElementById("changing-text");

function escribir() {
  let textoActual = textos[i];
  let visibleText = borrando ? textoActual.substring(0, j--) : textoActual.substring(0, j++);
  elemento.textContent = visibleText;

  if (!borrando && j === textoActual.length + 1) {
    borrando = true;
    setTimeout(escribir, 1200);
    return;
  }
  if (borrando && j < 0) {
    borrando = false;
    i = (i + 1) % textos.length;
  }
  setTimeout(escribir, speed);
}
escribir();

// ----- MENÚ HAMBURGUESA -----
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');

hamburger.addEventListener('click', () => {
  menu.classList.toggle('show');   // Para móviles (.menu.show)
  menu.classList.toggle('active'); // Para móviles (.navbar ul.active)
});

const navLinks = menu.querySelectorAll('a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('show');
    menu.classList.remove('active');
  });
});

const sideMenu = document.getElementById('sideMenu');
const closeMenu = document.getElementById('closeMenu');
const hamburgerBtn = document.getElementById('hamburger');

// Abrir menú lateral
hamburgerBtn.addEventListener('click', () => {
  sideMenu.classList.add('show');
});

// Cerrar menú lateral con la "X"
closeMenu.addEventListener('click', () => {
  sideMenu.classList.remove('show');
});

// Cerrar menú al hacer clic en un enlace
sideMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    sideMenu.classList.remove('show');
  });
});
