### Ü 5.1 b.array
Deklariert in einem Skript drei verschiedene Farben und speichert diese in einem Array.

### Ü 5.2 b.yourTurn
Ladet euch folgendes Script herunter:

[stripesAndStripes.jsx](downloads/stripesAndStripes.jsx)

Kopiert jetzt den eben erstellten Array in das Script und färbt jedes darin erstellte Rechteck mit einer zufälligen Farbe aus eurem Array ein.

### Ü 5.3 b.lotto
Schreibt ein Script, dass zufällig sechs Lottozahlen auswürfelt und in sechs Textrahmen schreibt. Ganz klassisch spielen wir 6 aus 49. Dabei müsst ihr darauf achten, dass eine Zahl nicht zwei mal ausgesucht werden kann. Wer will, kann sein Skript so erweitern, dass die Zahlen auch in Textfeldern im InDesign-Dokument gezeigt werden.

<br>

## Lösungen

### Ü 5.1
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

### Ü 5.2
```js
```

### Ü 5.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {
  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var numbers = [];

  var xPos = 30;
  var yPos = 30;
  var width = 10;
  var height = 10;


  // Array mit Zahlen von 1 bis 49
  for(var i = 1; i < 50; i++) {
    numbers.push(i);
  }

  // 6 Zahlen auswürfeln und zeichnen
  for(i = 0; i < 6; i++) {

    // zufällige Zahl aus Array auswählen
    var randomNumber = b.floor(b.random(numbers.length));
    b.println(numbers[randomNumber]);

    // Nummer schreiben
    b.fill(0);
    b.textAlign(Justification.CENTER_ALIGN, Justification.CENTER_ALIGN);
    b.text(numbers[randomNumber], xPos, yPos, width, height);

    // Kreis zeichnen
    b.noFill();
    b.ellipse(xPos + width / 2, yPos + height / 2, width, height);

    // benutzte Nummer aus Array entfernen, Position nach rechts rücken
    numbers.splice(randomNumber, 1);
    xPos = xPos + 15;
  }

}

b.go();
```

<br>

[<<&nbsp;&nbsp;&nbsp;Übung 4 | Zufall](Übung-4-|-Zufall) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übung 6 | Text&nbsp;&nbsp;&nbsp;>>](Übung-6-|-Text)
