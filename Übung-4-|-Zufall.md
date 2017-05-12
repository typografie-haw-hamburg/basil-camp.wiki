### Ü 4.1 b.lines
Schreibt ein Skript, das auf eurer Seite Linien zeichnet. Die Anzahl der Linien bestimmt ihr mit einer `prompt()`-Abfrage. Die Challenge ist, dass die Linien aneinander hängen sollen, am Ende also eine wilde, zusammenhängende Linie in dem InDesign-Dokument entsteht. Dazu verwendet ihr wieder `b.beginShape()`, `b.vertex()` und `b.endShape()`.

### Ü 4.2 b.link
Erweitert euer Skript nun, sodass an jeder Gelenkstelle ein Kreis gezeichnet wird.

### Ü 4.3 b.ifLink
Baut nun noch eine `if`-Abfrage mit ein. Die Kreise sollen nur noch auf der unteren Hälfte der Seite auf den Gelenken gezeichnet werden. Arbeitet dazu wieder mit den Systemvariable `b.height`.

Alternativ könnt ihr zufällig bestimmen lassen, an welchen Gelenken die Kreise gezeichnet werden sollen.

<br>

<!-- ## Lösungen

### Ü 4.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {
  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var lines = prompt("Wie viele Linien soll ich zeichnen?", 50);

  var x = b.random(0, b.width);
  var y = b.random(0, b.height);

  b.beginShape();

  for(var j = 0; j < lines; j++) {
    b.vertex(x, y);
    x = b.random(0, b.width);
    y = b.random(0, b.height);
  }

  b.endShape();

}

b.go();
```

### Ü 4.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {
  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var lines = prompt("Wie viele Linien soll ich zeichnen?", 50);

  var x = b.random(0, b.width);
  var y = b.random(0, b.height);
  var dia = 10;

  b.beginShape();

  for(var j = 0; j < lines; j++) {
    b.fill(0);
    b.ellipse(x, y, dia, dia);
    b.noFill();

    b.vertex(x, y);
    x = b.random(0, b.width);
    y = b.random(0, b.height);
  }

  b.endShape();

}

b.go();
```

### Ü 4.3 A
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {
  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();


  var lines = prompt("Wie viele Linien soll ich zeichnen?", 50);

  var x = b.random(0, b.width);
  var y = b.random(0, b.height);
  var dia = 10;

  b.beginShape();

  for(var i = 0; i < lines; i++) {
    if(y >= b.height / 2) {
      b.fill(0);
      b.ellipse(x, y, dia, dia);
      b.noFill();
    }

    b.vertex(x, y);
    x = b.random(0, b.width);
    y = b.random(0, b.height);
  }

  b.endShape();

}

b.go();
```

### Ü 4.3 B
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {
  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();


  var lines = prompt("Wie viele Linien soll ich zeichnen?", 50);

  var x = b.random(0, b.width);
  var y = b.random(0, b.height);
  var dia = 10;

  b.beginShape();

  for(var i = 0; i < lines; i++) {
    var randomCounter = b.random();

    if(randomCounter >= 0.5) {
      b.fill(0);
      b.ellipse(x, y, dia, dia);
      b.noFill();
    }

    b.vertex(x, y);
    x = b.random(0, b.width);
    y = b.random(0, b.height);
  }

  b.endShape();

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Übung 3 | Wiederholung](Übung-3-|-Wiederholung) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übung 5 | Arrays&nbsp;&nbsp;&nbsp;>>](Übung-5-|-Arrays)
