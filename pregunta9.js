// a) Recorrer la lista con un bucle for
const miLista = ["velma", "exploradora", "jane", "john", "harry"];

console.log("a) Bucle for:");
for (let i = 0; i < miLista.length; i++) {
  console.log(miLista[i]);
}

// b) Recorrer la lista con while e imprimir los nombres
console.log("\nb) Bucle while:");
let j = 0;
while (j < miLista.length) {
  console.log(miLista[j]);   // si quieres solo nombres, esta línea ya cumple el enunciado
  j++;
}

// c) Función flecha que devuelve un saludo
console.log("\nc) Función flecha:");
const saludar = () => "Hola mundo";
console.log(saludar());

    