// Tipos de datos en JavaScript

// Datos primitivos

let nombre = "Juan"; // String
let edad = 30; // Number   
let esEstudiante = true; // Boolean
let apellido; // Undefined
let direccion = null; // Null
let simbolo = Symbol("id"); // Symbol
let bigInt = 1234567890123456789012345678901234567890n; // BigInt
console.log(typeof nombre); // "string"
console.log(typeof edad); // "number"
console.log(typeof esEstudiante); // "boolean"
console.log(typeof apellido); // "undefined"    
console.log(typeof direccion); // "object" (esto es un error en JavaScript)
console.log(typeof simbolo); // "symbol"
console.log(typeof bigInt); // "bigint"

// Datos Complejos (Objetos)
let persona = { nombre: "Juan", edad: 30 }; // Object
let numeros = [1, 2, 3, 4, 5]; // Array
let fecha = new Date(); // Date
let funcion = function() { return "Hola"; }; // Function



console.log(typeof persona); // "object"
console.log(typeof numeros); // "object"

const mapa = new Map();
mapa.set("datos", { nombre: "Juan", edad: 30 });

console.log(mapa.get("datos")); // "Juan"
