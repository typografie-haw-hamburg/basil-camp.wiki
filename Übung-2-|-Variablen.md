### Ü 2.1 b.doubleRect
Schreibt ein Skript, das zwei Rechtecke zeichnet. Dabei ist eins doppelt so groß wie das andere.

### Ü 2.2 b.square
Schreibt ein Skript, das in der Mitte der Seite ein Quadrat zeichnet.

### Ü 2.3 b.trianglePro
Wieder ein Dreieck! Verwendet diesmal `b.beginShape()` und `b.endShape()`. Damit der Pfad auch geschlossen wird, schreibt ihr diesmal `b.beginShape(b.CLOSE)`. Nun könnt ihr das Dreieck einfärben – erkennt ihr im Ergebnis den Unterschied zum Dreieck der letzten Übung?

### Ü 2.4 b.typoTeaser
Fügt nun in euer Triangle-Script folgenden Code ein und seht was passiert:

```js
var myText = "I LOVE MY TRIANGLE"; 
var xPos = 20; 
var yPos = 20; 
var widthTextframe = 150; 
var heightTextframe = 30; 
b.text(myText, xPos, yPos, widthTextframe, heightTextframe);
```

_Achtung: jeder Variablenname darf in einem Skript nur einmal vorkommen. Falls ihr in eurem Skript bereits Variablen mit den Namen deklariert habt, passt ihr einfach den Code oben an._

<br>

<!-- ## Lösungen

### Ü 2.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.noFill();
  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var xPos = b.width / 2;
  var yPos = b.height / 2;
  var sideLength = 50;

  b.rect(xPos, yPos, sideLength, sideLength);
  b.rect(xPos, yPos, sideLength * 2, sideLength * 2);

}

b.go();
```

### Ü 2.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.noFill();
  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var xPos = b.width / 2;
  var yPos = b.height / 2;
  var sideLength = 50;

  b.rect(xPos, yPos, sideLength, sideLength);

}

b.go();
```

### Ü 2.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  var xOne = b.width / 2;
  var yOne = b.height / 2;

  var xTwo = 3 * b.width / 4;
  var yTwo = 3 * b.height / 4;

  var xThree = b.width / 4;

  var myColor = b.color(200, 165, 110);

  b.fill(myColor);
  b.strokeWeight(4);

  b.beginShape(b.CLOSE);
    b.vertex(xOne, yOne);
    b.vertex(xTwo, yTwo);
    b.vertex(xThree, yTwo);
  b.endShape();
}

b.go();
```

### Ü 2.4
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  var xOne = b.width / 2;
  var yOne = b.height / 2;

  var xTwo = 3 * b.width / 4;
  var yTwo = 3 * b.height / 4;

  var xThree = b.width / 4;

  var myColor = b.color(200, 165, 110);

  b.fill(myColor);
  b.strokeWeight(4);

  // triangle
  b.beginShape(b.CLOSE);
    b.vertex(xOne, yOne);
    b.vertex(xTwo, yTwo);
    b.vertex(xThree, yTwo);
  b.endShape();


  // typo teaser
  var myText = "I LOVE MY TRIANGLE";
  var xPos = 20;
  var yPos = 20;
  var widthTextframe = 150;
  var heightTextframe = 30;

  b.text(myText, xPos, yPos, widthTextframe, heightTextframe);

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Übung 1 | Formen](Übung-1-|-Formen) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übung 3 | Wiederholung&nbsp;&nbsp;&nbsp;>>](Übung-3-|-Wiederholung)
