##### Inhalt
[Kommentare](#kommentare)<br>
[Variablen](#variablen)<br>
[Rechnen](#rechnen)<br>
[for-loop](#for-loop)<br>
[if-else](#if-else)<br>
[Arrays](#arrays)<br>
[Eingabe / Ausgabe](#eingabe--ausgabe)

<br>

#### Kommentare
Kommentare werden bei der Scriptausführung ignoriert und dienen dazu den eigenen Code zu kommentieren.

```js
// Kommentare werden mit zwei Schrägstrichen eingeleitet
```

<br>

#### Variablen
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

<br>

#### Rechnen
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

<br>

#### for-loop
Ein for-loop ist eine Schleife, mit der man eine Befehlfolge mehrere Male ausführen kann. Eine Zählvariable (meist `i`), enthält die Nummer des aktuellen Durchlaufs.

```js
// for-loop, zählt von 0 bis 9 hoch
for(var i = 0; i < 10; i++) {
  b.println(i);                  // --> 0, 1, 2 ...
}
```

Die Syntax `for(var i = 0; i < 10; i++)` schlüsselt sich folgendermaßen auf:
* `var i = 0` Die Schleife zählt ab `0`.
* `i < 10` Die Schleife zählt weiter so lange `i` kleiner als `10` ist (und damit in der Regel 10 Schritte lang).
* `i++` Mit jedem Schleifenablauf wird `i` um `1` erhöht.

```js
// for-loop, gibt alle Strings einen Arrays aus
var names = ["Max", "Erika", "Jean", "John"];
for(var i = 0; i < names.length; i++) {
  b.println(names[i]);           // --> "Max", "Erika" ...
}
```

<br>

#### if-else
Mit den Anweisungen `if` und `else` lässt sich der eigentlich lineare Programmablauf verzweigen. Die Befehlsfolge im `if`-Statement wird nur ausgeführt, wenn die Bedingung in den runden Klammern zutrifft. Andernfalls wird die Befehlsfolge im (optionalen) `else`-Statement ausgeführt.

```js
// if-else Anweisung, die überprüft, ob i kleiner als drei ist oder nicht
if(x < 3) {
  b.println("x ist kleiner als 3");
} else {
  b.println("x ist nicht kleiner als 3");
}
```

<br>

#### Arrays
Wenn eine ganze Liste von Daten abgespeichert werden muss, verwendet man einen Array. Der Array enthält alle Werte, kann erweitert oder gekürzt werden und kann in einer Schleife durchlaufen werden. Der Zugriff folgt über Index-Nummern. Ein Array beginnt immer mit dem Index `0`.

```js
// Erstellen eines Arrays mit drei Namen
var names = ["Max", "Erika", "Jean"];

// Gesamten Array ausgeben
b.println(names);

// Zweites (!) Array-Element ausgeben
b.println(names[1]);

// Länge eines Arrays ausgeben
```

```js
var names = ["Max", "Erika", "Jean"];

// Hinzufügen eines weiteren Namens ans Ende
names.push("John");
b.println(names);                // --> Max,Erika,Jean,John

// Entfernen eines Elements von Index 2 des Arrays
names.splice(2, 1);
b.println(names);                // --> Max,Erika,John
```

```js
// Array mit einem for-loop durchlaufen
var names = ["Max", "Erika", "Jean"];
for(var i = 0; i < names.length; i++) {
  b.println(names[i]);           // --> "Max", "Erika" ...
}
```

<br>

#### Eingabe / Ausgabe
Mit dem Befehl `prompt()` kann eine Eingabe vom Benutzer abgefragt werden, die dann in einer Variablen abgespeichert wird. Mit dem Befehl `alert()` kann ein Text in einem Hinweisfenster ausgegeben werden.

```js
// Eingabe mit prompt() und anschließende Ausgabe des Ergebnisses
var age = prompt("Wie alt bist du?");
alert("Du bist " + age + " Jahre alt.");
```
