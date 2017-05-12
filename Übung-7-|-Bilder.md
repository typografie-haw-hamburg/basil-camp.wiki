### Ü 7.1 b.thumb
Schreibt ein Skript, das ein Daumenkino erstellt. Wir haben für euch [drei Bildsequenzen](https://drive.google.com/drive/folders/0By0JaqCWB7y9a3FzVmpsTEdkZk0) hinterlegt, sucht euch eine aus und speichert sie wieder im `data`-Ordner.

Für das Daumenkino brauchen wir ein mehrseitiges Dokument. Der Befehl, um eine neue Seite in dem InDesign-Dokument einzufügen, lautet `b.addPage()`. In dem Skript für das Daumenkino verwendet ihr bestimmt einen for-loop. Baut ihr den Befehl `b.addPage()` am Ende des Loops ein, wird eine neue Seite eingefügt – genau, was wir wollen!

### Ü 7.2 b.creative
Ihr seid wieder an der Reihe! Versucht, mit einem Bild eurer Wahl einen tollen Effekt zu scripten. Wendet dafür wieder `b.transformImage()` an. Ihr könnt es drehen, verzerren, verkleinern, in andere Formen laden, alles ist möglich!

<br>

<!-- ## Lösungen

### Ü 7.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.clear(b.doc());
  b.noStroke();


  for (var i = 1; i < 10; i++) {
    var img = b.image("mirror_" + i + ".png", 0, 0);

    var imgWidth = b.itemWidth(img);
    var imgHeight = b.itemHeight(img);

    var xPos = 0;
    var yPos = 0;

    var targetWidth = 300;
    var targetHeight = targetWidth / imgWidth * imgHeight;

    b.transformImage(img, xPos, yPos, targetWidth, targetHeight);
    b.addPage();

  }

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Übung 6 | Text](Übung-6-|-Text) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übersicht&nbsp;&nbsp;&nbsp;>>](Übungen)
