const prompt = require('prompt-sync')();

let numero = Number(prompt("escreva um numero:"))
for (let n = 1 ; n <= 10; n++)
console.log(numero + " x "+ n + " = " + (numero * n ))