//clase boton
class Boton {
  constructor(x, y, ancho, alto, texto) {
    this.posX = x;
    this.posY = y;
    this.ancho = ancho;
    this.alto = alto;
    this.texto = texto;
  }

  dibujar() {
    //cambia de color si el mouse esta encima
    if (this.mouseEncima()) {
      fill(35, 60, 120);
    } else {
      fill(15, 25, 60);
    }
    stroke(80, 120, 200);
    strokeWeight(2);
    rect(this.posX, this.posY, this.ancho, this.alto, 8);
    noStroke();

    fill(255);
    textSize(16);
    textAlign(CENTER, CENTER);
    text(this.texto, this.posX + this.ancho / 2, this.posY + this.alto / 2);
  }

  //devuelve true si el mouse esta adentro del boton
  mouseEncima() {
    return mouseX > this.posX && mouseX < this.posX + this.ancho && mouseY > this.posY && mouseY < this.posY + this.alto;
  }
}
