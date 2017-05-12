### Ü 3.1 b.minus
Schreibt ein Skript, das auf eurer Seite in regelmäßigen Abständen zehn Rechtecke neben- oder untereinander zeichnet. Die Rechtecke sollen die Form eines Minuszeichen haben.

### Ü 3.2 b.minusMinus
Erstellt ein Raster aus Minuszeichen. Die Anzahl der Zeilen und Spalten ist euch überlassen.

### Ü 3.3 b.creative
Entwickelt ausgehend von eurem Minuszeichen-Raster eine interessante Gestaltung und platziert euren Namen auf der Seite, wie in Ü 2.3. Probiert dabei die Funktionen aus, die wir gerade gemeinsam kennen gelernt haben (`b.rotate()`, `b.scale()`, `b.opacity()`) … stay in love with loops :heart:!

<br>

<!-- ## Lösungen

### Ü 3.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var xPos = 15;
  var yPos = 15;
  var rectWidth = 13;
  var rectHeight = 4;
  var distanceBetween = rectWidth + 7;

  for(var i = 0; i < 10; i++) {
    b.rect(xPos + i * distanceBetween, yPos, rectWidth, rectHeight);
  }

}

b.go();
```

### Ü 3.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {
  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);


  var xPos = 15;
  var yPos = 15;
  var rectWidth = 13;
  var rectHeight = 4;
  var distanceBetween = rectWidth + 7;
  var distanceUnder = rectHeight + 10;

  // MINUS
  // i-loop für die x-Achse
  for(var i = 0; i < 10; i++) {

    // j-loop für die y-Achse
    for(var j = 0; j < 20; j++) {
      b.rect(xPos + i * distanceBetween, yPos + j * distanceUnder, rectWidth, rectHeight);
    }

  }

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Übung 2 | Variablen](Übung-2-|-Variablen) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übung 4 | Zufall&nbsp;&nbsp;&nbsp;>>](Übung-4-|-Zufall)
