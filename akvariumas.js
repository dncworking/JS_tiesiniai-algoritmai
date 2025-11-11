"use strict";

let a = Number(prompt("Kiek zuvu gyvena akvariume?"));
let b = Number(prompt("Kiek zuvu idedama i akvariuma kiekviena diena?"));
let n = Number(prompt("Kiek dienu praejo?"));

let visoZuvu = a + b * n;
console.log(`Po 3 dienu akvariume gyvens ${visoZuvu} zuvu.`);
