<!-- ### B 4.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zufallszahlen auswürfeln

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  var one = b.random(10);
  var two = b.random(24, 38);

  var twoRound = b.round(two);
  var twoFloor = b.floor(two);
  var twoCeil = b.ceil(two);

  b.println("one is " + one);
  b.println("two is " + two);

  b.println("twoRound is " + twoRound);
  b.println("twoFloor is " + twoFloor);
  b.println("twoCeil is " + twoCeil);

}

b.go();
```

### B 4.2.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Kreise in zufälliger Position

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  for (var i = 0; i < 40; i++) {
    var randomX = b.random(b.width);
    var randomY = b.random(b.height);
    b.ellipse(randomX, randomY, 40, 40);
  }

}

b.go();
```

### B 4.2.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Kreise in zufälliger Position mit zufälliger Größe

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  for (var i = 0; i < 40; i++) {
    var randomX = b.random(b.width);
    var randomY = b.random(b.height);
    var randomRadius = b.random(5, 60);
    b.ellipse(randomX, randomY, randomRadius, randomRadius);
  }

}

b.go();
```

### B 4.3.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Kreise mit einer zufälligen Farbe

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var randomColor = b.color( b.random(255), b.random(255), b.random(255) );
  b.fill(randomColor);

  for (var i = 0; i < 40; i++) {
    var randomX = b.random(b.width);
    var randomY = b.random(b.height);
    var randomRadius = b.random(5, 60);
    b.ellipse(randomX, randomY, randomRadius, randomRadius);
  }

}

b.go();
```

### B 4.3.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Kreise mit zufälligen Farben

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  for (var i = 0; i < 40; i++) {
    var randomX = b.random(b.width);
    var randomY = b.random(b.height);
    var randomRadius = b.random(5, 60);

    var randomColor = b.color( b.random(255), b.random(255), b.random(255) );
    b.fill(randomColor);

    b.ellipse(randomX, randomY, randomRadius, randomRadius);
  }

}

b.go();
```

### B 4.4.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Kreise mit zwei Farben

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();

  var red = b.color(255, 0, 0);
  var blue = b.color(0, 0, 255);

  for (var i = 0; i < 40; i++) {
    var randomX = b.random(b.width);
    var randomY = b.random(b.height);
    var randomRadius = b.random(5, 60);

    var randomNumber = b.random(10);

    if(randomNumber < 5) {
      b.fill(red);
    } else {
      b.fill(blue);
    }

    b.ellipse(randomX, randomY, randomRadius, randomRadius);
  }

}

b.go();
```

### B 4.4.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zufällige Formen und Farben abhängig von der Kreisgröße

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();
  b.rectMode(b.CENTER);

  var red = b.color(255, 0, 0);
  var blue = b.color(0, 0, 255);

  for (var i = 0; i < 40; i++) {
    var randomX = b.random(b.width);
    var randomY = b.random(b.height);
    var randomRadius = b.random(5, 60);

    if(randomRadius > 30) {
      b.fill(red);
      b.rect(randomX, randomY, randomRadius, randomRadius);
    } else {
      b.fill(blue);
      b.ellipse(randomX, randomY, randomRadius, randomRadius);
    }
  }

}

b.go();
```

### B 4.4.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zufällige Formen mit User-Abfrage

function draw() {

  b.clear(b.doc());
  b.units(b.MM);
  b.noFill();
  b.rectMode(b.CENTER);

  var shapeNumber = prompt("Wie viele Formen sollen gezeichnet werden?", 20);

  var red = b.color(255, 0, 0);
  var blue = b.color(0, 0, 255);

  for (var i = 0; i < shapeNumber; i++) {
    var randomX = b.random(b.width);
    var randomY = b.random(b.height);
    var randomRadius = b.random(5, 30);

    if(randomRadius > 15) {
      b.fill(red);
      b.rect(randomX, randomY, randomRadius, randomRadius);
    } else {
      b.fill(blue);
      b.ellipse(randomX, randomY, randomRadius, randomRadius);
    }
  }

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Block 3 | Wiederholung](Block-3-|-Wiederholung) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Block 5 | Arrays&nbsp;&nbsp;&nbsp;>>](Block-5-|-Arrays)
