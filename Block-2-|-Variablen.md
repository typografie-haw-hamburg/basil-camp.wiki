<!-- ### B 2.1.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet Kreise mit Variablen

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var xPos = 100;
  var radius = 80;

  b.ellipse(xPos, 0, radius, radius);
  b.ellipse(xPos, 70, radius, radius);
  b.ellipse(xPos, 140, radius, radius);

}

b.go();
```

### B 2.1.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Rechnen mit Variablen zum Variieren der Kreise

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var xPos = 100;
  var yTop = 0;
  var radius = 80;

  b.ellipse(xPos, yTop, radius, radius);
  b.ellipse(xPos, yTop + 70, radius, radius / 2);
  b.ellipse(xPos, yTop + 140, radius, radius / 3);

}

b.go();
```

### B 2.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet Kreise am unteren rechten Seitenrand

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var radius = 40;
  var xPos = b.width;
  var yPos = b.height;

  b.ellipse(xPos, yPos, radius, radius);
  b.ellipse(xPos, yPos, radius * 2, radius * 2);
  b.ellipse(xPos, yPos, radius * 3, radius * 3);

}

b.go();
```

### B 2.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet eine Zickzacklinie mit b.beginShape() und b.endShape()

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var x1 = 40;
  var x2 = 120;
  var yTop = 0;

  b.beginShape();
    b.vertex(x1, yTop);
    b.vertex(x2, yTop + 20);
    b.vertex(x1, yTop + 40);
    b.vertex(x2, yTop + 60);
    b.vertex(x1, yTop + 80);
    b.vertex(x2, yTop + 100);
    b.vertex(x1, yTop + 120);
  b.endShape();

}

b.go();
```

### B 2.4.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet versetzte Rechtecke

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var size = 60;
  var yPos = 0;

  b.rect(0, yPos, size, size);
  yPos++;
  b.rect(0, yPos, size, size);
  yPos++;
  b.rect(0, yPos, size, size);
  yPos++;
  b.rect(0, yPos, size, size);
  yPos++;
  b.rect(0, yPos, size, size);

}

b.go();
```

### B 2.4.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet versetzte Rechtecke

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var size = 60;
  var yPos = 0;
  var step = size / 2;

  b.rect(0, yPos, size, size);
  yPos = yPos + step;
  b.rect(0, yPos, size, size);
  yPos = yPos + step;
  b.rect(0, yPos, size, size);
  yPos += step;
  b.rect(0, yPos, size, size);
  yPos += step;
  b.rect(0, yPos, size, size);

}

b.go();
```

### B 2.5.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Namen mit Strings ausgeben

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var firstName = "Max";
  var lastName = "Mustermann";

  alert("Hi, my name is " + firstName + " " + lastName);

}

b.go();
```

### B 2.5.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Seitenmaßen mit Strings ausgeben

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var width = b.round(b.width);
  var height = b.round(b.height);

  alert("Die Seite ist " + width + " mm breit und " + height + " mm hoch.");

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Block 1 | Formen](Block-1-|-Formen) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Block 3 | Wiederholung&nbsp;&nbsp;&nbsp;>>](Block-3-|-Wiederholung)
