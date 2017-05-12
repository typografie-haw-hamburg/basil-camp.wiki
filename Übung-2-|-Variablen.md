### Ü 2.1 b.doubleRect
Schreibt ein Skript, das zwei Rechtecke zeichnet. Dabei ist eins doppelt so groß wie das andere.

### Ü 2.2 b.square
Schreibt ein Skript, das in der Mitte der Seite ein Quadrat zeichnet.

### Ü 2.3 b.trianglePro
Wieder ein Dreieck! Verwendet diesmal `b.beginShape()` und `b.endShape()`. Damit der Pfad auch geschlossen wird, schreibt ihr diesmal `b.beginShape(b.CLOSE)`. Nun könnt ihr das Dreieck einfärben – erkennt ihr im Ergebnis den Unterschied zum Dreieck der letzten Übung?

### Ü 2.4 b.typoTeaser
Fügt nun in euer triangle-Skript folgenden Code ein und seht was passiert:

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

## Lösungen

### Ü 2.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.noFill();
  b.clear(b.doc());
  b.rectMode(b.CENTER);

  // tits
  b.fill(50);
  b.rect(100, 100, 30, 30);
  b.rect(150, 100, 30, 30);

  // nipples
  b.fill(200);
  b.rect(100, 100, 5, 5);
  b.rect(150, 100, 5, 5);

}

b.go();
```

### Ü 2.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  b.line(150, 100, 180, 120);
  b.line(180, 120, 130, 120);
  b.line(130, 120, 150, 100);

}

b.go();
```
<br>

[<<&nbsp;&nbsp;&nbsp;Übung 1 | Formen](Übung-1-|-Formen) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übung 3 | Wiederholung&nbsp;&nbsp;&nbsp;>>](Übung-3-|-Wiederholung)
