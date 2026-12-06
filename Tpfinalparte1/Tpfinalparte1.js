let pantallaActual = 1;
let musicaZelda;
let musicaIniciada = false;
let imagen1;
let imagen2;
let imagen3;
let imagen4;
let imagen5;
let imagen6;
let imagen7;
let imagen8;
let imagen9;
let imagen10;
let imagen11;
let imagen12;
let imagen13;
let imagen14;
let imagen15;
let imagen16;
let imagen17;
let imagen18;
let imagen19;
let imagen20;
let imagen21;
let imagen22;
let imagen23;
let imagen24;
let imagen25;

let titulos = [
  "Prólogo",
  "El comienzo",
  "El anciano",
  "¿Qué camino elegís?",
  "El Bosque Perdido",
  "La Montaña de Fuego",
  "¿Confiás en Navi?",
  "¿Qué haces?",
  "El Lago Sagrado",
  "La Trampa",
  "La Amistad",
  "La Erupción",
  "Salida del bosque",
  "El rescate",
  "Final Heroico",
  "El templo del tiempo",
  "¿Qué haces?",
  "Héroe solitario",
  "Derrota",
  "El prisionero",
  "El valle",
  "La persecución",
  "Castillo Oscuro",
  "La Oscuridad",
  "Final Oscuro"
];

let descripciones = [
  "Hyrule está en peligro. Ganon ha robado la Trifuerza y la princesa Zelda ha desaparecido.",
  "Link se despierta en su casa y encuentra una carta de Zelda y un mapa. Emprende viaje.",
  "Un sabio le habla sobre las tres reliquias que pueden detener a Ganon.",
  "Link debe decidir qué camino tomar para continuar su aventura.",
  "El bosque está lleno de niebla. Aparece un hada llamada Navi.",
  "Un Goron intenta mover una roca gigante que bloquea el paso.",
  "Navi le ofrece a Link su ayuda para atravesar el bosque. ¿Decidirá confiar en ella?",
  "El Goron necesita ayuda para despejar el camino. Link debe decidir qué hacer.",
  "Navi te lleva a un lago oculto. Obtenés la Reliquia de Valor.",
  "Te perdés en un laberinto. Perdés una vida, pero lográs salir del bosque en estado crítico.",
  "El Goron te agradece y se suma a pelear junto a Link para derrotar a Ganon.",
  "La montaña entra en erupción. Lográs escapar, pero llegás herido al valle.",
  "Después de mucho tiempo, por fin encontrás un camino que conduce al Templo del Tiempo.",
  "Liberás a Zelda. Te entrega la última reliquia y juntos enfrentan a Ganon.",
  "Juntos derrotan a Ganon. La Trifuerza restaura Hyrule y el reino vuelve a la paz. La luz siempre vence.",
  "Las puertas se abren. Ahí está Zelda. Goron se acerca y quiere ayudar a Link.",
  "Link debe decidir cómo enfrentarse a Ganon.",
  "Te lanzás solo a la pelea sin esperar ayuda.",
  "Ganon consigue vencerte y atraparte, pero Zelda logra escapar.",
  "Quedás prisionero, encerrado en las profundidades del Castillo Oscuro. Zelda deberá buscar la forma de ayudarte.",
  "Encontrás un puente muy antiguo que conduce al Templo del Tiempo.",
  "Ganon ve que Link consigue la ayuda de Goron y huye. Link y Goron van tras él.",
  "Alcanzan a Ganon y Goron pelea con él.",
  "Ganon derrota a Goron.",
  "Ganon gana y condena a Hyrule a la oscuridad eterna. Zelda queda prisionera y Link es encerrado."
];

function preload() {
  soundFormats('mp3', 'ogg');
  musicaZelda = loadSound("libraries/sonido/musicaDeFondo.mp3");
  imagen1 = loadImage("libraries/imagenes/1.png");
  imagen2 = loadImage("libraries/imagenes/2.png");
  imagen3 = loadImage("libraries/imagenes/3.png");
  imagen4 = loadImage("libraries/imagenes/4.png");
  imagen5 = loadImage("libraries/imagenes/5.png");
  imagen6 = loadImage("libraries/imagenes/6.png");
  imagen7 = loadImage("libraries/imagenes/7.png");
  imagen8 = loadImage("libraries/imagenes/8.png");
  imagen9 = loadImage("libraries/imagenes/9.png");
  imagen10 = loadImage("libraries/imagenes/10.png");
  imagen11 = loadImage("libraries/imagenes/11.png");
  imagen12 = loadImage("libraries/imagenes/12.png");
  imagen13 = loadImage("libraries/imagenes/13.png");
  imagen14 = loadImage("libraries/imagenes/14.png");
  imagen15 = loadImage("libraries/imagenes/15.png");
  imagen16 = loadImage("libraries/imagenes/16.png");
  imagen17 = loadImage("libraries/imagenes/17.png");
  imagen18 = loadImage("libraries/imagenes/18.png");
  imagen19 = loadImage("libraries/imagenes/19.png");
  imagen20 = loadImage("libraries/imagenes/20.png");
  imagen21 = loadImage("libraries/imagenes/21.png");
  imagen22 = loadImage("libraries/imagenes/22.png");
  imagen23 = loadImage("libraries/imagenes/23.png");
  imagen24 = loadImage("libraries/imagenes/24.png");
  imagen25 = loadImage("libraries/imagenes/25.png");
}

function setup() {
  createCanvas(800, 450);
}

function draw() {
  background(20);

  if (pantallaActual == 1) {
    image(imagen1, 0, 0, 800, 450);
  }
  else if (pantallaActual == 2) {
    image(imagen2, 0, 0, 800, 450);
  }
  else if (pantallaActual == 3) {
    image(imagen3, 0, 0, 800, 450);
  }
  else if (pantallaActual == 4) {
    image(imagen4, 0, 0, 800, 450);
  }
  else if (pantallaActual == 5) {
    image(imagen5, 0, 0, 800, 450);
  }
  else if (pantallaActual == 6) {
    image(imagen6, 0, 0, 800, 450);
  }
  else if (pantallaActual == 7) {
    image(imagen7, 0, 0, 800, 450);
  }
  else if (pantallaActual == 8) {
    image(imagen8, 0, 0, 800, 450);
  }
  else if (pantallaActual == 9) {
    image(imagen9, 0, 0, 800, 450);
  }
  else if (pantallaActual == 10) {
    image(imagen10, 0, 0, 800, 450);
  }
  else if (pantallaActual == 11) {
    image(imagen11, 0, 0, 800, 450);
  }
  else if (pantallaActual == 12) {
    image(imagen12, 0, 0, 800, 450);
  }
  else if (pantallaActual == 13) {
    image(imagen13, 0, 0, 800, 450);
  }
  else if (pantallaActual == 14) {
    image(imagen14, 0, 0, 800, 450);
  }
  else if (pantallaActual == 15) {
    image(imagen15, 0, 0, 800, 450);
  }
  else if (pantallaActual == 16) {
    image(imagen16, 0, 0, 800, 450);
  }
  else if (pantallaActual == 17) {
    image(imagen17, 0, 0, 800, 450);
  }
  else if (pantallaActual == 18) {
    image(imagen18, 0, 0, 800, 450);
  }
  else if (pantallaActual == 19) {
    image(imagen19, 0, 0, 800, 450);
  }
  else if (pantallaActual == 20) {
    image(imagen20, 0, 0, 800, 450);
  }
  else if (pantallaActual == 21) {
    image(imagen21, 0, 0, 800, 450);
  }
  else if (pantallaActual == 22) {
    image(imagen22, 0, 0, 800, 450);
  }
  else if (pantallaActual == 23) {
    image(imagen23, 0, 0, 800, 450);
  }
  else if (pantallaActual == 24) {
    image(imagen24, 0, 0, 800, 450);
  }
  else if (pantallaActual == 25) {
    image(imagen25, 0, 0, 800, 450);
  }

  if (pantallaActual != 1) {
    noFill();
    rect(100, 15, 600, 130);
    rect(70, 145, 660, 100);

    fill(255);
    textAlign(CENTER);

    textSize(14);
    text("PANTALLA " + pantallaActual, 400, 40);

    textSize(32);
    text(titulos[pantallaActual - 1], 400, 100);

    textSize(18);
    text(descripciones[pantallaActual - 1], 80, 160, 640, 150);

    if (pantallaActual == 4) {
      boton(100, 350, 250, 50, "Entrar al Bosque Perdido");
      boton(450, 350, 250, 50, "Ir a la Montaña de Fuego");
    }
    else if (pantallaActual == 7) {
      boton(100, 350, 250, 50, "Sí, confío en Navi");
      boton(450, 350, 250, 50, "No, no confío");
    }
    else if (pantallaActual == 8) {
      boton(100, 350, 250, 50, "Ayudar al Goron");
      boton(450, 350, 250, 50, "Robar los explosivos");
    }
    else if (pantallaActual == 17) {
      boton(100, 350, 250, 50, "Atacar solo");
      boton(450, 350, 250, 50, "Atacar con Goron");
    }
    else if (pantallaActual == 15) {
      boton(275, 350, 250, 50, "Volver al inicio");
    }
    else if (pantallaActual == 20) {
      boton(275, 350, 250, 50, "Volver al inicio");
    }
    else if (pantallaActual == 25) {
      boton(275, 350, 250, 50, "Volver al inicio");
    }
    else {
      boton(275, 350, 250, 50, "Continuar");
    }
  }
}
function boton(x, y, ancho, alto, textoBoton) {
  fill(255);
  textSize(16);
  textAlign(CENTER);
  text(textoBoton, x + ancho / 2, y + alto / 2 + 5);
}
function mousePressed() {
  if (musicaIniciada == false) {
    musicaZelda.play();
    musicaIniciada = true;
  }

  if (pantallaActual == 1) {
    if (mouseX > 300 && mouseX < 510 && mouseY > 375 && mouseY < 430) {
      pantallaActual = 2;
    }
  }
  else if (pantallaActual == 4) {
    if (mouseX > 100 && mouseX < 350 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 5;
    }
    else if (mouseX > 450 && mouseX < 700 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 6;
    }
  }
  else if (pantallaActual == 7) {
    if (mouseX > 100 && mouseX < 350 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 9;
    }
    else if (mouseX > 450 && mouseX < 700 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 10;
    }
  }
  else if (pantallaActual == 8) {
    if (mouseX > 100 && mouseX < 350 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 11;
    }
    else if (mouseX > 450 && mouseX < 700 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 12;
    }
  }
  else if (pantallaActual == 17) {
    if (mouseX > 100 && mouseX < 350 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 18;
    }
    else if (mouseX > 450 && mouseX < 700 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 22;
    }
  }
  else if (pantallaActual == 15) {
    if (mouseX > 275 && mouseX < 525 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 1;
    }
  }
  else if (pantallaActual == 20) {
    if (mouseX > 275 && mouseX < 525 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 1;
    }
  }
  else if (pantallaActual == 25) {
    if (mouseX > 275 && mouseX < 525 && mouseY > 350 && mouseY < 400) {
      pantallaActual = 1;
    }
  }
  else {
    if (mouseX > 275 && mouseX < 525 && mouseY > 350 && mouseY < 400) {
      if (pantallaActual == 1) {
        pantallaActual = 2;
      }
      else if (pantallaActual == 2) {
        pantallaActual = 3;
      }
      else if (pantallaActual == 3) {
        pantallaActual = 4;
      }
      else if (pantallaActual == 5) {
        pantallaActual = 7;
      }
      else if (pantallaActual == 6) {
        pantallaActual = 8;
      }
      else if (pantallaActual == 9) {
        pantallaActual = 13;
      }
      else if (pantallaActual == 10) {
        pantallaActual = 16;
      }
      else if (pantallaActual == 11) {
        pantallaActual = 21;
      }
      else if (pantallaActual == 12) {
        pantallaActual = 21;
      }
      else if (pantallaActual == 13) {
        pantallaActual = 14;
      }
      else if (pantallaActual == 14) {
        pantallaActual = 15;
      }
      else if (pantallaActual == 16) {
        pantallaActual = 17;
      }
      else if (pantallaActual == 18) {
        pantallaActual = 19;
      }
      else if (pantallaActual == 19) {
        pantallaActual = 20;
      }
      else if (pantallaActual == 21) {
        pantallaActual = 16;
      }
      else if (pantallaActual == 22) {
        pantallaActual = 23;
      }
      else if (pantallaActual == 23) {
        pantallaActual = 24;
      }
      else if (pantallaActual == 24) {
        pantallaActual = 25;
      }
    }
  }
}
