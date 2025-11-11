"use strict";
let k = Number(prompt("Koks automobiliu skaicius:"));
let m = Number(prompt("Koks kiekis automobiliu telpa i kelta: "));


let kelimuSkaicius = Math.floor(k / m);

let liko = k % m;

console.log(`Perkels per kartu: ${kelimuSkaicius}`);
console.log(`Liks neperkelta: ${liko}`);
