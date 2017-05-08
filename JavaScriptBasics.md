### Kommentare
Kommentare werden bei der Scriptausführung ignoriert und dienen dazu den eigenen Code zu kommentieren.

```js
// Kommentare werden mit zwei Schrägstrichen eingeleitet
```

### Variablen
In Variablen kann man Werte oder Objekte speichern, um später noch einmal darauf zurückgreifen zu können. Die gespeicherten Werte können jederzeit geändert werden.

```js
// Variablen festlegen
var myNumber = 7;
var myString = "Hallo";
var myRect = b.rect();
```

```js
// Variablen ändern
var myNumber = 7;
myNumber++;                      // --> 8
myNumber += 4;                   // --> 12
myNumber = myNumber / 2;         // --> 6
myNumber = 27;                   // --> 27

var myString = "Hallo";
myString = myString + " Welt!";  // --> "Hallo Welt!"
```

### Rechnen
Mit den Symbolen `+`, `-`, `*` und `/` kann gerechnet werden. Es gilt Punkt- vor Strichrechnung.
```js
// Grundrechenarten
var sum = 4 + 8;                 // --> 12
var difference = 4 - 8;          // --> -4
var product = 4 * 8;             // --> 32
var quotient = 4 / 8;            // --> 0.5
```

```js
// Punkt- vor Strichrechnung
var number1 = 1 + 2 * 5;         // --> 11
var number2 = (1 + 2) * 5;       // --> 15
```

### for-loop
Ein for-loop ist eine Schleife, mit der man eine Befehlfolge mehrere Male ausführen kann. Dabei legt man eine Zählvariable fest (meist `i`), die die Nummer des aktuellen Durchlaufs enthält.

```js
// for-loop, zählt von 0 bis 9 hoch
for(var i = 0; i < 10; i++) {
  b.println(i);                  // --> 0, 1, 2 ...
}
```

Die Syntax `for(var i = 0; i < 10; i++)` schlüsselt sich folgendermaßen auf:
`var i = 0` Die Schleife zählt ab `0`.
`i < 10` Die Schleife zählt weiter so lange `i` kleiner als `10` ist (und damit in der Regel 10 Schritte lang).
`i++` Mit jedem Schleifenablauf wird `i` um `1` erhöht.

```js
// for-loop, gibt alle Strings einen Arrays aus
var names = ["Max", "Erika", "Jean", "John"];
for(var i = 0; i < names.length; i++) {
  b.println(names[i]);           // --> "Max", "Erika" ...
}
```