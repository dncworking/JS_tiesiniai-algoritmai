"use strict";

let v = Number(prompt("Iveskite automobilio greiti (kh/h):"));
let ilgis = 264;
let greitisMS = (v * 1000) / 3600;
let laikas = ilgis / greitisMS;
console.log(`Automobilis tuneli pravaziuos per ${laikas.toFixed(2)} s`);
