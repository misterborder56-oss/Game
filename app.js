let juegoActivo = true;

let enemigos = [];
let balas = [];

let puntos = 0;
let vidas = 3;

// dificultad
let velocidadEnemigos = 4;
let velocidadBalas = 8;
let spawnRate = 1500;
let tiempoJuego = 0;

let anchoPantalla = window.innerWidth;

// 🔥 COOLDOWN
let puedeDisparar = true;
let cooldown = 400; // milisegundos

// ====================
// 🎮 MOVIMIENTO
// ====================
function tik() {
  let nave = document.getElementById("nave");
  let anterior = nave.previousElementSibling;
  if (anterior) nave.parentNode.insertBefore(nave, anterior);
}

function tok() {
  let nave = document.getElementById("nave");
  let siguiente = nave.nextElementSibling;
  if (siguiente) nave.parentNode.insertBefore(siguiente, nave);
}

// ====================
// 👾 ENEMIGO
// ====================
function crearEnemigo() {
  let nave = document.getElementById("nave");
  let juego = document.getElementById("juego");

  let enemigo = document.createElement("div");
  enemigo.textContent = "(-)";
  enemigo.classList.add("enemigo");

  let naveRect = nave.getBoundingClientRect();
  let juegoRect = juego.getBoundingClientRect();

  let offset = (Math.random() * 60) - 30;

  enemigo.style.top = (naveRect.top - juegoRect.top + offset) + "px";
  enemigo.style.left = anchoPantalla + "px";

  juego.appendChild(enemigo);

  enemigos.push({ el: enemigo, x: anchoPantalla });
}

// ====================
// 🚀 MOVER ENEMIGOS
// ====================
function moverEnemigos() {
  if (!juegoActivo) return;

  enemigos.forEach((e, i) => {
    e.x -= velocidadEnemigos;
    e.el.style.left = e.x + "px";

    if (e.x < 0) {
      e.el.remove();
      enemigos.splice(i, 1);
    }

    detectarColision(e, i);
  });
}

// ====================
// 🔫 DISPARO CON COOLDOWN
// ====================
function disparar() {
  if (!juegoActivo || !puedeDisparar) return;

  puedeDisparar = false;

  let nave = document.getElementById("nave");
  let juego = document.getElementById("juego");

  let bala = document.createElement("div");
  bala.textContent = "•";
  bala.classList.add("bala");

  let naveRect = nave.getBoundingClientRect();
  let juegoRect = juego.getBoundingClientRect();

  bala.style.top = (naveRect.top - juegoRect.top) + "px";
  bala.style.left = "60px";

  juego.appendChild(bala);

  balas.push({ el: bala, x: 60 });

  // activar cooldown
  setTimeout(() => {
    puedeDisparar = true;
  }, cooldown);
}

// ====================
// 💥 MOVER BALAS
// ====================
function moverBalas() {
  balas.forEach((b, i) => {
    b.x += velocidadBalas;
    b.el.style.left = b.x + "px";

    if (b.x > anchoPantalla) {
      b.el.remove();
      balas.splice(i, 1);
    }

    detectarDisparo(b, i);
  });
}

// ====================
// 💀 COLISIÓN NAVE
// ====================
function detectarColision(e, index) {
  let nave = document.getElementById("nave");

  let naveRect = nave.getBoundingClientRect();
  let enemigoRect = e.el.getBoundingClientRect();

  let margen = 5;

  let colision =
    naveRect.left < enemigoRect.right - margen &&
    naveRect.right > enemigoRect.left + margen &&
    naveRect.top < enemigoRect.bottom - margen &&
    naveRect.bottom > enemigoRect.top + margen;

  if (colision) {
    e.el.remove();
    enemigos.splice(index, 1);

    vidas--;
    actualizarVidas();

    if (vidas <= 0) gameOver();
  }
}

// ====================
// 🎯 DISPARO HIT
// ====================
function detectarDisparo(b, indexBala) {
  enemigos.forEach((e, indexEnemigo) => {
    let balaRect = b.el.getBoundingClientRect();
    let enemigoRect = e.el.getBoundingClientRect();

    let hit =
      balaRect.left < enemigoRect.right &&
      balaRect.right > enemigoRect.left &&
      balaRect.top < enemigoRect.bottom &&
      balaRect.bottom > enemigoRect.top;

    if (hit) {
      e.el.remove();
      b.el.remove();

      enemigos.splice(indexEnemigo, 1);
      balas.splice(indexBala, 1);

      sumarPuntos(10);
    }
  });
}

// ====================
// ⭐ PUNTOS
// ====================
function sumarPuntos(cantidad) {
  puntos += cantidad;
  document.getElementById("puntos").textContent =
    "Puntos: " + puntos;
}

// ====================
// ❤️ VIDAS
// ====================
function actualizarVidas() {
  document.getElementById("vidas").textContent =
    "Vidas: " + vidas;
}

// ====================
// 💀 GAME OVER
// ====================
function gameOver() {
  juegoActivo = false;
  document.getElementById("estado").textContent =
    "💀 GAME OVER | Puntos: " + puntos;
}

// ====================
// 🔄 REINICIAR
// ====================
function reiniciar() {
  location.reload();
}

// ====================
// ⚡ DIFICULTAD
// ====================
function aumentarDificultad() {
  tiempoJuego++;

  if (tiempoJuego % 3 === 0) {
    velocidadEnemigos += 0.6;
    spawnRate -= 120;

    if (spawnRate < 300) spawnRate = 300;
  }
}

// ====================
// 👾 SPAWN
// ====================
function loopSpawn() {
  if (!juegoActivo) return;

  let cantidad = Math.floor(Math.random() * 2) + 1;

  for (let i = 0; i < cantidad; i++) {
    crearEnemigo();
  }

  setTimeout(loopSpawn, spawnRate);
}

// ====================
// 🔁 LOOPS
// ====================
setInterval(moverEnemigos, 50);
setInterval(moverBalas, 50);
setInterval(aumentarDificultad, 1000);

loopSpawn();