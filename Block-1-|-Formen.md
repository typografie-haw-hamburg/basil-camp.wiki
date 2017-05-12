<!-- ### B 1.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet zwei Linien

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  b.line(40, 10, 80, 100);
  b.line(150, 80, 30, 200);

}

b.go();
```

### B 1.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet ein Rechteck

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  b.rect(40, 80, 100, 100);

}

b.go();
```

### B 1.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet zwei Rechtecke mit unterschiedlichen rectModes

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  // green
  b.stroke(0, 255, 0);
  b.rect(80, 50, 100, 100);

  // red
  b.stroke(255, 0, 0);
  b.rectMode(b.CENTER);
  b.rect(80, 50, 100, 100);
}

b.go();
```

### B 1.4
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zeichnet farbige Ellipsen

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noStroke();

  b.fill(255, 236, 198);
  b.ellipse(50, 100, 60, 60);
  b.ellipse(120, 100, 60, 60);

  b.fill(210, 126, 106);
  b.ellipse(50, 105, 10, 10);
  b.ellipse(120, 105, 10, 10);

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Übersicht](Home) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Block 2 | Variablen&nbsp;&nbsp;&nbsp;>>](Block-2-|-Variablen)
