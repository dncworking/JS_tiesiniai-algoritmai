"use strict";

let a = Number(prompt("Koks trapecijos ilgesniojo pagrindo ilgis:"));
let b = Number(prompt("Koks trapecijos trumpesniojo pagrindo ilgis:"));
let h = Number(prompt("Koks trapecijos aukstines ilgis:"));

let trapecijosPlotas = ((a + b) / 2) * h;
console.log(`Trapecijos plotas ${trapecijosPlotas}`);
