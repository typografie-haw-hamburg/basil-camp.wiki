<!-- ### B 7.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Bild platzieren

function draw() {

  b.clear(b.doc());

  b.noFill();
  b.noStroke();

  var robo = b.image("robo_1.png", 20, 30);

}

b.go();
```

### B 7.2.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Bild skalieren

function draw() {

  b.clear(b.doc());

  b.noStroke();

  var xPos = 20;
  var yPos = 30;

  var robo = b.image("robo_1.png", xPos, yPos);

  var roboWidth = b.itemWidth(robo);
  var roboHeight = b.itemHeight(robo);

  var scaleFactor = 0.5;

  b.transformImage(robo, xPos, yPos, roboWidth * scaleFactor, roboHeight * scaleFactor);

}

b.go();
```

### B 7.2.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Bild mehrfach platzieren und skalieren

function draw() {

  b.clear(b.doc());

  b.noStroke();

  var xPos = 20;
  var yPos = 30;

  var robo = b.image("robo_1.png", xPos, yPos);

  var roboWidth = b.itemWidth(robo);
  var roboHeight = b.itemHeight(robo);

  b.remove(robo);

  for (var i = 0; i < 10; i++) {
    var scaleFactor = (i + 1) * 0.1;

    b.image("robo_1.png", xPos, yPos, roboWidth * scaleFactor, roboHeight * scaleFactor);

  }

}

b.go();
```

### B 7.2.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Bild auf Zielgröße skalieren

function draw() {

  b.clear(b.doc());

  b.noStroke();

  var xPos = 20;
  var yPos = 30;

  var robo = b.image("robo_1.png", xPos, yPos);

  var roboWidth = b.itemWidth(robo);
  var roboHeight = b.itemHeight(robo);

  var targetWidth = 100;
  var targetHeight = targetWidth / roboWidth * roboHeight;


  b.transformImage(robo, xPos, yPos, targetWidth, targetHeight);

}

b.go();
```

### B 7.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Bild in Form platzieren

function draw() {

  b.clear(b.doc());
  b.noFill();

  b.noStroke();

  var myEllipse = b.ellipse(100, 100, 80, 200);

  b.image("robo_1.png", myEllipse);

}

b.go();
```

### B 7.4
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Sequenz von Bildern platzieren

// Erklären
// Dateinamen als String zusammensetzen

function draw() {

  b.clear(b.doc());
  b.noFill();

  b.noStroke();

  for (var i = 1; i < 10; i++) {

    var xPos = b.random(b.width);
    var yPos = b.random(b.height);

    var robo = b.image("robo_" + i + ".png", xPos, yPos);

    var roboWidth = b.itemWidth(robo);
    var roboHeight = b.itemHeight(robo);

    var targetWidth = 100;
    var targetHeight = targetWidth / roboWidth * roboHeight;


    b.transformImage(robo, xPos, yPos, targetWidth, targetHeight);
  }

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Block 6 | Text](Block-6-|-Text) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übersicht&nbsp;&nbsp;&nbsp;>>](Home)
