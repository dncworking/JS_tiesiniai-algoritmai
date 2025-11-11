"use strict";

let pirmadienis = Number(prompt("Ivesk kiek pamoku pirmadieni:"));
let antradienis = Number(prompt("Ivesk kiek pamoku antradieni:"));
let treciadienis = Number(prompt("Ivesk kiek pamoku treciadieni:"));
let ketvirdatienis = Number(prompt("Ivesk kiek pamoku penktadieni:"));
let penktadienis = Number(prompt("Ivesk kiek pamoku penktadieni:"));

let visoPamoku =
  pirmadienis + antradienis + treciadienis + ketvirdatienis + penktadienis;

let visoMinuciu = visoPamoku * 45;

console.log(`Pamoku skaicius: ${visoPamoku}`);
console.log(`Tai sudaro minuciu: ${visoMinuciu}`);
