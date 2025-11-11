"use strict";

let kiekis = Number(prompt("Kiek puodeliu reikia supakuoti:"));


let puodeliaiDezuteje = 3;


let pilnosDezutes = Math.floor(kiekis / puodeliaiDezuteje);


let liko = kiekis % puodeliaiDezuteje;

console.log(`Pilnu dezuciu skaicius: ${pilnosDezutes}`);
console.log(`Nesupakuotu puodeliu skaicius: ${liko}`);
