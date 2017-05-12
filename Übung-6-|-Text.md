### Ü 6.1 b.load
Ladet mit basil.js einen Text, den ihr mitgebracht habe in euer Dokument. Dieser muss davor im Ordner `data` liegen. Platziert ihn nach eurer Lust und Laune in dem Dokument und richtet ihn mit der Funktion `b.textAlign()`. Was in die Klammer muss (und kann), findet ihr natürlich in der reference von basil.js. Blocksatz oder Flattersatz – nehmt, was ihr wollt.

### Ü 6.2 b.select
Wählt nun den Text mit dem Auswahlwerkzeug aus und schreibt ein neues Skript, das den ausgewählten Textrahmen erkennt und in einer Variable speichert. Lasst euch in der Konsole oder mit `alert()` die Anzahl der Wörter ausgeben.

### Ü 6.3 b.linkText
Beim basil.js-Download sind auch Beispielskripte dabei. Im Ordner `exampleScripts → typography` findet ihr ein Script namens `linkTextFrames`. Öffnet das Script in Sublime und probiert es aus. Versucht dann euer vorheriges Script so zu ändern, dass der Text ebenfalls von einem Textrahmen in den nächsten fließt. Beachtet, dass ihr dafür den Textrahmen   so klein halten müsst, dass Übersatztext entsteht.

### Ü 6.4 b.creative
Der Text steht in einem oder mehreren mit einander verlinkten Textrahmen, jetzt könnt ihr euch endlich an den Wörtern und Buchstaben austoben! Speichert wie gehabt die Wörter oder Buchstaben in einem Array.

Im Typo-Cheatsheet sind die Funktionen aufgelistet, mit denen ihr den Text formatieren könnt. Sucht euch zwei davon aus und wendet sie an.

_optional_:<br>
Für die, die es noch wilder treiben wollen: sucht euch ein Wort aus, das sich im eurem Text ein paar mal wiederholt. Versucht, diese mit Linien zu verbinden. Um zu überprüfen, ob es sich um die selben Wörter handelt, arbeitet ihr mit der Eigenschaft `contents`. Um die Positionen der Linien zu bestimmen, findet ihr mit `b.bounds()` die Werte der entsprechenden Wörter heraus.

<br>

<!-- ## Lösungen

### Ü 6.1
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.clear(b.doc());
  b.units(b.MM);

  // textfile und das InDesign-Dokument müssen davor im Ordner data gespeichert werden
  var content = b.loadString("EinHundKommtSeltenAllein.txt");

  var tfX = 10;
  var tfY = 10;
  var tfWidth = b.width - 2 * tfX;
  var tfHeigth = b.height - 2 * tfY;

  b.textAlign(Justification.FULLY_JUSTIFIED);
  b.text(content, tfX, tfY, tfWidth, tfHeigth);
}

b.go();
```

### Ü 6.2
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {

  b.units(b.MM);

  var mySelection = b.selection();

  var myWords = b.words(mySelection);

  confirm("In dem Text stehen " + myWords.length + " Woerter.");

}

b.go();
```

### Ü 6.3
```js
// @includepath "~/Documents/;%USERPROFILE%Documents";
// @include "basiljs/basil.js";

function draw() {
  b.clear(b.doc());
  b.units(b.MM);

  var myText = b.loadString("EinHundKommtSeltenAllein.txt");

  var tfX = 10;
  var tfY = 10;
  var tfWidth = 100;
  var tfHeight = 100;

  b.textAlign(Justification.FULLY_JUSTIFIED);

  var tfA = b.text(myText, tfX, tfY, tfWidth, tfHeight);
  var tfB = b.text("", tfX, tfY + 150, tfWidth, tfHeight);
  b.linkTextFrames(tfA, tfB);

}

b.go();
```

<br> -->

[<<&nbsp;&nbsp;&nbsp;Übung 5 | Arrays](Übung-5-|-Arrays) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; [Übung 7 | Bilder&nbsp;&nbsp;&nbsp;>>](Übung-7-|-Bilder)
