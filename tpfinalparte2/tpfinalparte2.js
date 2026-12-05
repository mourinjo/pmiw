//video youtube https://youtu.be/Tn4T2GSzIYM
//variables globales
let juego;
let imagenesJugador = [];
let imgCorazon;
let imgOrbeClaro;
let imgOrbeOscuro;
let imgBarra;
let imgFondoPerdiste;
let imgFondoGana;
let imgCreditos;

let sndJuego;
let sndAvanzar;
let sndVictoria;
let sndDerrota;
let sndCreditos;
let sndRecolectar;
let sndDano;

function preload() {
  //imagenes con loadImage
  imgCorazon = loadImage("data/corazon.png");
  imgOrbeClaro = loadImage("data/orbebuena.png");
  imgOrbeOscuro = loadImage("data/orbemala.png");
  imgBarra = loadImage("data/barraenergia.png");
  imgFondoPerdiste = loadImage("data/fondoperdiste.jpg");
  imgFondoGana = loadImage("data/fondogana.jpg");
  imgCreditos = loadImage("data/creditos.jpg");

  for (let i = 0; i < 4; i++) {
    imagenesJugador[i] = [];
  }

  imagenesJugador[0][0] = loadImage("data/protagonistaarriba1.png");
  imagenesJugador[0][1] = loadImage("data/protagonistaarriba2.png");
  imagenesJugador[0][2] = loadImage("data/protagonistaarriba3.png");

  imagenesJugador[1][0] = loadImage("data/protagonistaabajo1.png");
  imagenesJugador[1][1] = loadImage("data/protagonistaabajo2.png");
  imagenesJugador[1][2] = loadImage("data/protagonistaabajo3.png");

  imagenesJugador[2][0] = loadImage("data/protagonistaizquierda1.png");
  imagenesJugador[2][1] = loadImage("data/protagonistaizquierda2.png");
  imagenesJugador[2][2] = loadImage("data/protagonistaizquierda3.png");

  imagenesJugador[3][0] = loadImage("data/protagonistaderecha1.png");
  imagenesJugador[3][1] = loadImage("data/protagonistaderecha2.png");
  imagenesJugador[3][2] = loadImage("data/protagonistaderecha3.png");

  //sonidos con loadSound
  sndJuego = loadSound("data/sonidojuego.mp3");
  sndAvanzar = loadSound("data/sonidoavanzar.mp3");
  sndVictoria = loadSound("data/victoria.mp3");
  sndDerrota = loadSound("data/derrota.mp3");
  sndCreditos = loadSound("data/creditos.mp3");
  sndRecolectar = loadSound("data/recoleccionorbeazul.mp3");
  sndDano = loadSound("data/dano.mp3");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();

  //volumen con setVolume
  sndJuego.setVolume(0.1);
  sndAvanzar.setVolume(0.1);
  sndVictoria.setVolume(0.1);
  sndDerrota.setVolume(0.1);
  sndCreditos.setVolume(0.1);
  sndRecolectar.setVolume(0.4);
  sndDano.setVolume(0.1);
}

function draw() {
  background(10, 5, 30);
  juego.dibujar();
}

//mousePressed para hacer click en los botones
function mousePressed() {
  if (juego.estado === "contexto") {
    if (juego.botonContinuar.mouseEncima()) {
      sndAvanzar.play();
      juego.estado = "instrucciones";
    }
  } else if (juego.estado === "instrucciones") {
    if (juego.botonComenzar.mouseEncima()) {
      sndAvanzar.play();
      juego.iniciar();
      //loop para que la musica se repita
      sndJuego.loop();
    }
  } else if (juego.estado === "gana" || juego.estado === "pierde") {
    if (juego.botonReiniciar.mouseEncima()) {
      sndVictoria.stop();
      sndDerrota.stop();
      sndAvanzar.play();
      juego.reiniciar();
    } else if (juego.botonCreditos.mouseEncima()) {
      sndVictoria.stop();
      sndDerrota.stop();
      sndCreditos.loop();
      juego.estado = "creditos";
    }
  } else if (juego.estado === "creditos") {
    if (juego.botonVolver.mouseEncima()) {
      sndCreditos.stop();
      sndAvanzar.play();
      juego.reiniciar();
    }
  }
}
