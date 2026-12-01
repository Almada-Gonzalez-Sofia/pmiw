let fondo;
let jugadorLink;
let jugadorGanon;

class Juego {
  constructor() {
    this.pantalla = new Pantalla();
    this.estadoAnterior = "inicio";

    this.corazonesLink = [corazonlink1, corazonlink2, corazonlink3];
    this.corazonesGanon = [corazonganon1, corazonganon2, corazonganon3];

    this.crearJugadores();
  }

  crearJugadores() {
    jugadorLink = new Link();
    jugadorGanon = new Ganon();
  }

  dibujar() {
    if (this.pantalla.estado == "inicio") {
      this.pantalla.dibujarInicio();
    }

    if (this.pantalla.estado == "juego") {
      if (this.estadoAnterior != "juego") {
        this.crearJugadores();
      }

      this.dibujarCombate();

      if (jugadorGanon.vidas <= 0) {
        this.pantalla.estado = "victoria";
      } else if (jugadorLink.vidas <= 0) {
        this.pantalla.estado = "derrota";
      }
    }

    if (this.pantalla.estado == "victoria") {
      this.pantalla.dibujarVictoria();
    }

    if (this.pantalla.estado == "derrota") {
      this.pantalla.dibujarDerrota();
    }

    this.estadoAnterior = this.pantalla.estado;
  }

  dibujarCombate() {
    image(fondo, 0, 0, 800, 400);

    image(vidaLink, 20, 5, 200, 60);

    if (jugadorLink.vidas >= 1) {
      image(this.corazonesLink[0], 55, 55, 50, 30);
    }

    if (jugadorLink.vidas >= 2) {
      image(this.corazonesLink[1], 100, 55, 50, 30);
    }

    if (jugadorLink.vidas >= 3) {
      image(this.corazonesLink[2], 145, 55, 50, 30);
    }

    image(vidaGanon, 600, 5, 200, 60);

    if (jugadorGanon.vidas >= 1) {
      image(this.corazonesGanon[0], 625, 55, 50, 30);
    }

    if (jugadorGanon.vidas >= 2) {
      image(this.corazonesGanon[1], 660, 55, 50, 30);
    }

    if (jugadorGanon.vidas >= 3) {
      image(this.corazonesGanon[2], 695, 55, 50, 30);
    }

    jugadorLink.dibujar();
    jugadorGanon.dibujar();
  }

  mousePresionado() {
    this.pantalla.mousePresionado();
  }
}
