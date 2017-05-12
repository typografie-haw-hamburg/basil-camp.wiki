<!-- ### B 5.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Array anlegen und anzeigen

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  // Sitznachbarn
  var neighbors = ["Hans", "Leonie", "Tina", "Martin"];

  b.println(neighbors);

  b.println(neighbors[1]);

  b.println(neighbors.length);

}

b.go();
```

### B 5.2.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Array durchloopen

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  // Sitznachbarn
  var neighbors = ["Hans", "Leonie", "Tina", "Martin"];

  for(var i = 0; i < neighbors.length; i++) {
    alert(neighbors[i]);
  }

}

b.go();
```

### B 5.2.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Zufälliges Array-Element ausgeben

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  // Sitznachbarn
  var neighbors = ["Hans", "Leonie", "Tina", "Martin"];

  var randomIndex = b.floor(b.random(0, neighbors.length));

  var randomPerson = neighbors[randomIndex];

  alert("Die zufällig auserwählte Person ist: " + randomPerson);
}

b.go();
```

### B 5.3.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Elemente mit bestimmten Eigenschaften sammeln

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  var shortNames = [];

  // Sitznachbarn
  var neighbors = ["Hans", "Leonie", "Tina", "Martin"];

  for (var i = 0; i < neighbors.length; i++) {
    var myNeighbor = neighbors[i];
    if(myNeighbor.length < 5) {
      shortNames.push(myNeighbor);
    }
  }

  alert(shortNames);

}

b.go();
```

### B 5.3.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Elemente aus Array entfernen

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  // Sitznachbarn
  var neighbors = ["Hans", "Leonie", "Tina", "Martin"];

  alert(neighbors);

  neighbors.splice(2, 1);

  alert(neighbors);

}

b.go();
```

### B 5.4
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Textrahmen erstellen

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  var textFrame = b.text("Hallo Hallo.", 10, 10, 100, 100);
}

b.go();
```

### B 5.5.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Text formatieren

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  var textFrame = b.text(b.LOREM, 0, 0, 200, 100);

  b.typo(textFrame, "pointSize", 30);
  b.typo(textFrame, "appliedFont", "Helvetica");
  b.typo(textFrame, "underline", true);
}

b.go();
```

### B 5.5.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Textrahmen unterschiedlich formatieren

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  var textFrame = b.text(b.LOREM, 0, 0, 200, 100);

  b.typo(textFrame, "pointSize", 30);
  b.typo(textFrame, "appliedFont", "Helvetica");
  b.typo(textFrame, "underline", true);

  var textFrame2 = b.text(b.LOREM, 0, 150, 200, 100);

  b.typo(textFrame2, "pointSize", 20);
  b.typo(textFrame2, "appliedFont", "Georgia");
  b.typo(textFrame2, "fillColor", b.color(200, 111, 83));
  b.typo(textFrame2, "horizontalScale", 200);
}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Block 4 | Zufall](Block-4-|-Zufall) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Block 6 | Text&nbsp;&nbsp;&nbsp;>>](Block-6-|-Text)
