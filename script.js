const textos = [
  "¡Hola! Soy Miguel Hernández",
  "Hello! I am Miguel Hernández",
  
];

let i = 0;     
let j = 0;     
let borrando = false;
let speed = 60; 
const elemento = document.getElementById("changing-text");

function escribir() {
  let textoActual = textos[i];
  let visibleText;

  if (borrando) {
    visibleText = textoActual.substring(0, j--);
  } else {
    visibleText = textoActual.substring(0, j++);
  }

  // 🔹 Ahora solo muestra el texto, sin símbolos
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
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.navbar ul');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.navbar ul li a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});
