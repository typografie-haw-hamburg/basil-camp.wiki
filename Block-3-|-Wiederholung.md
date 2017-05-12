<!-- ### B 3.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Hochzählen mit for-loop

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  for (var i = 0; i < 10; i++) {
    b.println("i ist " + i);
  }

}

b.go();
```

### B 3.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zehn Rects zeichnen mit for-loop

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var xPos = b.width / 2;
  var yPos = 10;
  var dia = 15;
  var distance = 20;

  for (var i = 0; i < 10; i++) {
    b.rect(xPos, yPos + i * distance, dia, dia);
  }

}

b.go();
```

### B 3.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zehn rotierte Rects zeichnen mit for-loop

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var angle = b.radians(12.5);

  var xPos = b.width / 2;
  var yPos = 10;
  var dia = 15;
  var distance = 25;

  for (var i = 0; i < 10; i++) {
    b.rotate(angle);
    b.rect(xPos, yPos + i * distance, dia, dia);
  }

}

b.go();
```

### B 3.4
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zehn skalierte Rects zeichnen mit for-loop

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var xPos = b.width / 2;
  var yPos = 10;
  var dia = 15;
  var factor = 25;

  for (var i = 0; i < 10; i++) {
    b.scale(1.1, 0.9);
    b.rect(xPos, yPos + i * factor, dia, dia);
  }

}

b.go();
```

### B 3.5
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zehn Rects mit unterschiedlicher Deckkraft

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.rectMode(b.CENTER);

  var xPos = b.width / 2;
  var yPos = 10;
  var dia = 15;
  var distance = 25;
  var factorOpacity = 5;

  for (var i = 0; i < 10; i++) {
    var rect = b.rect(xPos, yPos + i * distance, dia, dia);
    b.opacity(rect, i * factorOpacity);
  }

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Block 2 | Variablen](Block-2-|-Variablen) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Block 4 | Zufall&nbsp;&nbsp;&nbsp;>>](Block-4-|-Zufall)
