"use strict";
let n = Number(prompt("Kiek saldainiu gauna Marius?"));
let a = Number(prompt("Po kiek saldainiu suvalgo?"));
let k = Number(prompt("Kelios dienos liko iki Kaledu?"));

let dienosSaldainiai = n - a;

let visoSaldainiu = dienosSaldainiai * k;

let rinkiniai = Math.floor(visoSaldainiu / a);

let liko = visoSaldainiu % a;

console.log(`Marius dovanas paruos ${rinkiniai} draugu`);
console.log(`Supakavus dovanas liks ${liko} saldainiai`);
