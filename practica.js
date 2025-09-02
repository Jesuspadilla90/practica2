// //ejercicio uno 
const texto = "bienvenido a la practica 2"

 console.log(".::ejercicio uno :: .");
 console.log(texto.toLowerCase());
 console.log(texto.toUpperCase())

// //ejercicio Dos 
console.log("\n\n . :: ejercicio dos  :: .")
 const frase = "hola mundo "
 const fraselimpia= frase.trim();
 console.log(fraselimpia);


// //ejercicio tres
console.log("\n\n . :: ejercicio tres  :: .")
 const palabra ="HotWheels"
 const palabraNueva= palabra.substring(3,9)
 console.log (palabraNueva)


// === Ejercicio de Tarea ===
// Contar caracteres de una cadena sin espacios

let texto = "Su nombre";      // Cadena de ejemplo

// trim() elimina espacios al inicio y al final
// replace(/ /g, "") elimina todos los espacios internos
let sinEspacios = texto.trim().replace(/ /g, "");

// length devuelve la cantidad de caracteres
console.log("Texto original: " + texto);
console.log("Texto sin espacios: " + sinEspacios);
console.log("Cantidad de caracteres (sin contar espacios): " + sinEspacios.length);



