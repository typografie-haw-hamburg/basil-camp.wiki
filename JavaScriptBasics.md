#### Kommentare
Kommentare werden bei der Scriptausführung ignoriert und dienen dazu den eigenen Code zu kommentieren.

```js
// Kommentare werden mit zwei Schrägstrichen eingeleitet
```

#### Variablen
In Variablen kann man Werte oder Objekte speichern, um später noch einmal darauf zurückgreifen zu können. Die gespeicherten Werte können jederzeit geänder werden.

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

#### Rechnen
Mit den Symbolen `+`, `-`, `*` und `/` kann gerechnet werden.
```js
// Grundrechenarten
var sum = 4 + 8;                 // --> 12
var difference = 4 - 8;          // --> -4
var product = 4 * 8;             // --> 32
var quotient = 4 / 8;            // --> 0.5
```

```js
// Es gilt Punkt- vor Strichrechnung
var number1 = 1 + 2 * 5;         // --> 11
var number2 = (1 + 2) * 5;       // --> 15
```