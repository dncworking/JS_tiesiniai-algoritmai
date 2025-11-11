let a = Number(prompt("Koks sienos ilgis:"));
let h = Number(prompt("Koks sienos plotis:"));
let k = Number(prompt("Kokia plytos kaina:"));

let plytosIlgis = 0.2;
let plytosAukstis = 0.1;

let kiekIlgyje = a / plytosIlgis;
let kiekAukstyje = h / plytosAukstis;


let visoPlytu = kiekIlgyje * kiekAukstyje;


let suma = visoPlytu * k;

console.log(`Plytu kiekis: ${visoPlytu}`);
console.log(`Plytos kainuos: ${suma} Lt`);
