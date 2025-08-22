1. Tipos de Variables (var, let, const)
// Ejercicio 1.1
var nombre = "Carlos";
console.log("Nombre inicial:", nombre); // Carlos
nombre = "Ana";
console.log("Nombre reasignado:", nombre); // Ana

// Ejercicio 1.2
const apellido = "Gómez";
console.log(apellido);
// apellido = "Pérez"; // ❌ Error: Assignment to constant variable
// Explicación: const no permite reasignar una nueva referencia.

// Ejercicio 1.3
if (false) {
  let edad = 25;
}
// console.log(edad); // ❌ ReferenceError
// Explicación: edad solo existe dentro del bloque if.

2. Tipos de Datos (Primitivos y Complejos)
// Ejercicio 2.1
let texto = "Hola";
let numero = 42;
let booleano = true;
let vacio = null;
let indefinido;

console.log(typeof texto);       // string
console.log(typeof numero);      // number
console.log(typeof booleano);    // boolean
console.log(typeof vacio);       // object (quirk de JS)
console.log(typeof indefinido);  // undefined

// Ejercicio 2.2
let persona = { nombre: "Lucía", edad: 30 };
let hobbies = ["leer", "viajar", "correr"];

console.log(typeof persona); // object
console.log(typeof hobbies); // object (los arrays son objetos en JS)

3. Conversión de Tipos
// Ejercicio 3.1 (Implícita)
let numero1 = 10;
let numero2 = "5";

console.log(numero1 + numero2); // "105" (concatenación, string)
console.log(numero1 * numero2); // 50 (conversión implícita a número)

// Ejercicio 3.2 (Explícita)
console.log(String(25));       // "25"
console.log(Number("100"));    // 100
console.log(Boolean(""));      // false
console.log(Boolean("hola"));  // true

4. Operadores, Condicionales, Ciclos y Excepciones
// Ejercicio 4.1
console.log(10 === "10"); // false (compara valor y tipo)
console.log(10 == "10");  // true (compara solo valor)

// Ejercicio 4.2
let numero = 7;
if (numero % 2 === 0) {
  console.log("Par");
} else {
  console.log("Impar");
}

// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Ejercicio 4.4
try {
  throw new Error("Este es un error.");
} catch (e) {
  console.log("Ocurrió un error pero todo está bajo control:", e.message);
}

5. Funciones y Arrow Functions
// Ejercicio 5.1
function multiplicar(a, b) {
  return a * b;
}
console.log(multiplicar(3, 4)); // 12

// Ejercicio 5.2
const multiplicarArrow = (a, b) => a * b;
console.log(multiplicarArrow(5, 6)); // 30

// Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log(saludar());

6. Scope y Contextos
// Ejercicio 6.1
let globalVar = "Soy global";

function demoScope() {
  let localVar = "Soy local";
  console.log(globalVar); // funciona
  console.log(localVar);  // funciona
}
demoScope();
console.log(globalVar); // funciona
// console.log(localVar); // ❌ Error: no está definida fuera de la función

// Ejercicio 6.2
let coche = {
  marca: "Toyota",
  mostrarMarca: function () {
    console.log("La marca es:", this.marca);
  }
};
coche.mostrarMarca(); // "La marca es: Toyota"
// this se refiere al objeto que invoca el método (coche).

7. Arrays
// Ejercicio 7.1 (Mutables)
let frutas = ["Manzana", "Banana"];
frutas.push("Naranja");
console.log(frutas); // ["Manzana", "Banana", "Naranja"]
frutas.pop();
console.log(frutas); // ["Manzana", "Banana"]

// Ejercicio 7.2 (Inmutables)
let numeros = [1, 2, 3];
let dobles = numeros.map(n => n * 2);
let mayores = numeros.filter(n => n > 1);
console.log(dobles);  // [2, 4, 6]
console.log(mayores); // [2, 3]

// Ejercicio 7.3 (Iteración)
frutas.forEach(f => console.log(f)); // imprime cada fruta
console.log(frutas.find(f => f === "Banana"));     // "Banana"
console.log(frutas.findIndex(f => f === "Manzana")); // 0

8. Objetos y Clases
// Ejercicio 8.1
let libro = {
  titulo: "1984",
  autor: "George Orwell",
  mostrarInfo: function () {
    console.log(this.titulo + " de " + this.autor);
  }
};
libro.mostrarInfo(); // 1984 de George Orwell

// Ejercicio 8.2
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }
  saludar() {
    return "Hola, soy " + this.nombre;
  }
}
let gato = new Animal("Mishi");
console.log(gato.saludar());

// Ejercicio 8.3
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}
let perro = new Perro("Firulais", "Labrador");
console.log(perro.saludar()); // Hola, soy Firulais