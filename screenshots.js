#includepath "~/Documents/;%USERPROFILE%Documents";
#include "basiljs/bundle/basil.js";

function draw() {

  var red = b.color(255, 0, 0);
  var blue = b.color(0, 0, 255);

  for (var i = 0; i < 50; i++) {
    if(i % 2 == 0) {
      b.stroke(red);
      b.strokeWeight(0.8);
    } else {
      b.stroke(blue);
      b.strokeWeight(0.8);
    }
  }

  b.line(0, i * step, b.width, b.height - (i * step) );


  b.ellipse(0, 0, side, side);
  b.ellipse(0, 0, side * 2, side * 2);
  b.ellipse(0, 0, side * 3, side * 3);

  b.stroke(255, 0, 0);
  b.strokeWeight(5);



}
b.go();