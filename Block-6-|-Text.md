<!-- ### B 6.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Text aus Datei laden

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  // Textdatei muss in einem Ordner names data gesichert sein
  var myText = b.loadString("Ahnenforschung.txt");

  var x = 10;
  var y = 10;
  var w = b.width - 2 * x;
  var h = b.height - 2 * y;

  b.text(myText, x, y, w, h);

}

b.go();
```

### B 6.2.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Text in Wörter und Buchstaben zerlegen

function draw() {

  var textFrame = b.selection();

  var words = b.words(textFrame);
  var chars = b.characters(textFrame);

  alert("In dem Textfeld stehen " + words.length + " Wörter …");
  alert("… aus " + chars.length + " Zeichen.");

}

b.go();
```

### B 6.2.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Bestimmtes Wort formatieren

function draw() {

  var textFrame = b.selection();

  var words = b.words(textFrame);
  var chars = b.characters(textFrame);

  // falsch: zeigt nur das Wort-Objekt
  alert(words[3]);

  // richtig: zeigt den String eines Worts
  alert(words[3].contents);

  var myWord = words[5];

  b.typo(myWord, "pointSize", 60);
  b.typo(myWord, "fillColor", b.color(255, 0, 0));
  b.typo(myWord, "skew", 24);

}

b.go();
```

### B 6.2.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Wörter zufällig formatieren

function draw() {

  var textFrame = b.selection();

  var words = b.words(textFrame);

  for (var i = 0; i < words.length; i++) {
    var myWord = words[i];
    b.typo(myWord, "baselineShift", b.random(-8, 8));
    b.typo(myWord, "pointSize", b.random(4, 30));
  }

}

b.go();
```

### B 6.3.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Wortanfänge markieren

function draw() {

  var textFrame = b.selection();

  var words = b.words(textFrame);

  var thirdWord = words[2];
  var thirdWordBounds = b.bounds(thirdWord);

  // inspect bounds in console
  b.inspect(thirdWordBounds);

  b.noStroke();
  b.fill(255, 0, 0);

  for (var i = 0; i < words.length; i++) {
    var myWord = words[i];
    var myBounds = b.bounds(myWord);

    b.ellipse(myBounds.left, myBounds.baseline, 4, 4);
  }

}

b.go();
```

### B 6.3.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Boxen um Wörter zeichnen

function draw() {

  var textFrame = b.selection();

  var words = b.words(textFrame);

  b.noStroke();
  b.fill(255, 0, 0);

  for (var i = 0; i < words.length; i++) {
    var myWord = words[i];
    var myBounds = b.bounds(myWord);

    b.rect(myBounds.left, myBounds.top, myBounds.width, myBounds.height);
  }

}

b.go();
```

### B 6.4
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

// Bestimmte Wörter markieren

function draw() {

  var textFrame = b.selection();

  var words = b.words(textFrame);

  var thirdWordBounds = b.bounds(words[2]);

  // inspect bounds in console
  b.inspect(thirdWordBounds);

  b.noStroke();
  b.fill(255, 0, 0);

  for (var i = 0; i < words.length; i++) {
    var myWord = words[i];
    var myWordContents = myWord.contents;

    if(b.startsWith(myWordContents, "a")) {
      var myBounds = b.bounds(myWord);

      b.rect(myBounds.left, myBounds.top, myBounds.width, myBounds.height);
    }
  }

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Block 5 | Arrays](Block-5-|-Arrays) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Block 7 | Bilder&nbsp;&nbsp;&nbsp;>>](Block-7-|-Bilder)
