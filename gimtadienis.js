"use strict";

let a = Number(prompt("Kiek sausainiu iskepe Tautvydas?"));
let b = Number(prompt("Keli draugai dar atsinese po tiek pat sausainiu?"));
let c = Number(prompt("Kiek zmoniu is viso dalyvavo sventeje?"));

let visoSausainiu = a + b * a;

let kiekKiekvienas = Math.floor(visoSausainiu / c);

let likoTautvydui = visoSausainiu % c;

console.log(`Kiekvienas sventes dalyvis gavo po ${kiekKiekvienas} sausainius`);
console.log(`Tautvydui papildomai atiteko ${likoTautvydui} sausainiai`);
