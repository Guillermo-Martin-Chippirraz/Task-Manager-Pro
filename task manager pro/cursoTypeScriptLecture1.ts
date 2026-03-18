//Tipos básicos
/*
En typescript, las variables se declaran y asignan siguiendo la siguiente estructura:
let [nombreVariable]: [tipo] = [contenido];

Tipos primitivos:
    string - Cadena de texto - Puede ser cualquier cadena de caracteres de cualquier longitud >= 0
    number - Número racional o entero - Puede ser cualquier número del conjunto racional.
    boolean - Booleano, valor de verdad - true o false
    undefined - indefinido - sólo undefined
    null - nulo - sólo null
    any - Cualtquiera - Literalmente cualquier otro tipo
*/
let nombre: string = "Paquito";
let edad: number = 28;
let activo: boolean = true;
let indefinido: undefined = undefined;
let nulo: null = null;
let cualquiera: any = "miau";

/*
En typescript, los arrays consisten en variables especiales compuestas por un conjunto totalmente ordenado variables primitivas.
Se declaran de dos formas:
let [nombreArray]: [tipo][] = [valor1, valor2, valor3, ..., valorN];
let [nombreArray]: Array<[tipo]> = [valor1, valor2, valor3, ..., valorN];
*/

let numeros: number[] = [1, 2, 3];
let nombres: Array<string> = ["Ana", "Luis"];

/*
En typescript, los objetos son tipos compuestos en el que la variable se define por una serie de atributos de cualquier tipo básico.
Se declaran así:
let [nombreObjeto]: { [nombreAtributo1]: [tipoAtributo1]; [nombreAtributo2]: [tipoAtributo2]; ...; } = {
    [nombreAtributo1]: [valorAtributo1],
    [nombreAtributo2]: [valorAtributo2],
    ...
    [nombreAtributoN]: [valorAtributoN]
}
*/
let persona: { nombre: string; edad: number } = {
    nombre: "Guillermo",
    edad: 28
};

//Interfaces y Types
//Ambos sirven para describir estructuras, pero tienen diferencias sutiles.

//Interface
/*
Ideal para describir objetos y modelos de datos.
Se declara así:
interface [NombreInterface] {
    [nombreAtributo1]: [tipoAtributo1];
    [nombreAtributo2]: [tipoAtributo2];
    ...;
    [nombreAtributoN]: [tipoAtributoN];
}
*/

interface Usuario {
    id: number;
    nombre: string;
    activo: boolean;
}

//Type
/*
Mayor flexibilidad: puede representar uniones, funciones, tipos complejos.
Se declaran así:
type [NombreUnion] = [tipo1] | [tipo2] | ... | [tipoN];

type [NombreFuncion] = ([nombreParametro]: [tipoParametro]) => [tipoRetorno];
*/

type ID = number | string;

type UsuarioFn = (nombre: string) => void;

//¿Cuál usar?
/*
    Interfaces -> modelos de datos, objetos, APIs.
    Types -> uniones, funciones, utilidades avanzadas.
*/

//Funciones tipadas
/*
En typescript, los métodos se llaman funciones y pueden declararse como funciones libremente o como constantes.
Pueden tener parámetros y un retorno.
Se declaran de dos formas:
function [nombreFunción]([nombreParámetro1]: [tipoParámetro1], [nombreParámetro2]: [tipoParámetro2], ..., [nombreParámetroN]: [tipoParámetroN]): [tipoRetorno] {
    [contenido de la función];
    return [contenidoRetorno];
}

const [nombreFunción] = ([nombreParámetro1]: [tipoParámetro1], [nombreParámetro2]: [tipoParámetro2], ..., [nombreParámetroN]: [tipoParámetroN]): [tipoRetorno] => {
    [contenido de la función];
    return [contenidoRetorno];
}

const [nombreFunción] = ([nombreParámetro1]: [tipoParámetro1], [nombreParámetro2]: [tipoParámetro2], ..., [nombreParámetroN]: [tipoParámetroN]): [tipoRetorno] => [contenidoRetorno];
*/

function sumar(a: number, b:number): number {
    return a + b;
}

const restar = (a: number, b: number): number => {
    return a - b;
}

const multiplicar = (a: number, b: number): number => a*b;

//Parámetros opcionales
/* 
Si se añade el símbolo '?' tras el nombre de un parámetro, este se vuelve opcional, es decir, no hace falta introducirlo al invocar la función.
Tampoco es necesario indicar explícitamente el tipo de retorno. Si no se especifica, también se puede devolver un valor.

*/

function saludar(nombre: string, saludo?: string) {
    return `${saludo ?? "Hola"}, ${nombre}`; //Indicando con ??, podemos definir el valor por defecto, en caso de que el parámetro opcional esté vacío.
}

/*
En la última función vista, se devuelve una cadena de texto especial que usa el valor de los parámetros.
Este tipo de texto utiliza las comillas simples de apertura (`) para encapsular el contenido entre ellas.
Con el símbolo de dólar ($) seguido del nombre de un parámetro entre llaves ({}), para invocar el contenido del parámetro
y su valor por defecto (?? [valorPorDefecto]), en caso de ser un parámetro opcional. El resto del contenido se considera de tipo
string.
*/

//Narrowing (acotar tipos)
/*Cuando un valor puede ser de varios tipos, TS obliga a comprobarlo.*/

function imprimirID(id: number | string) {
    if (typeof id === "string") {
        console.log(id.toUpperCase());
    } else {
        console.log(id.toFixed(2));
    }
}

/*
Algunas anotaciones sobre la última función.
Como se puede observar, el parámetro es un type llamado id que puede ser numérico o cadena de texto.
En la condición del if, invoco el tipo de un type a través de typeof [nombreType], que devuelve una cadena de texto
El operador === hace lo mismo que en javascript, es decir, identifica si los operandos a ambos lados de este son idénticos tanto en contenido como en tipo.
La función console.log() imprime el contenido entre paréntesis por consola.
La función toUpperCase() devuelve el string que lo invoca en mayúsculas.
La función toFixed trunca o expande un número racional para que muestre un determinado número de decimales.
El número indicado entre paréntesis indica el número de decimales en que se fija el número.
El número de decimales puede ser en el intervalo [0, 20].
*/

//Tipado de APIs (fetch)
/*
Como el objetivo de este curso intensivo es aprender TS con React, es conveniente empezar desde el día uno a trabajar con APIs.
Para hacer peticiones a una API se requiere seguir una serie de pasos listados aquí:

1. Definir el tipo de respuesta. Es decir, si es un POST, un GET, un PUT, etc.
    Para esto utilizamos interfaces.
2. Declarar la función de llamada a la API.
    En este contexto, se sigue la siguiente estructura:
    async function [nombreFunción]: Promise<[NombreRespuesta][]> {
        const [nombreRespuesta] = await fetch([url]);
        return res.json();
    }
3. Uso.
    [nombreFunción].then([funciónLambda]);
*/

// Defeinición del tipo de respuesta.
interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// Declaración de la función de llamada a la API.
/*
Conceptos:
    - Funciones asíncronas: Simplifican el uso síncrono de promesas y realizan algún comportamiento en un grupo de Promises.
    - async: Define una función asíncrona.
    - Promise: Representa la compleción de una operación asíncrona. Semejante a la devolución de llamadas estructuradas.
    - await: Pausa la ejecución de la función asíncrona y espera la resolución de la Promise pasada, para luego, reanudar la ejecución de
        la función async.
    - fetch(): Método que toma una ruta de acceso al recurso que desea recuperar. Devuelve una Promise.
    - json(): Método que formatea una estructura a formato JSON. 
*/
async function getPosts(): Promise<Post[]> {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    return res.json();
}

//Uso
/*
    - then: Enlaza los callbacks con las devoluciones o rechazos de Promises.
*/
getPosts().then(posts => {
    console.log(posts[0].title);
})

//Introducción a Generics
/*
Los generics permiten crear funciones reutilizables sin perder tipado. Se usa la letra T en el lugar en el que
debería ir el tipo para indicar que no es específico de la función.
*/

function identidad<T>(valor: T): T {
    return valor;
}

const num = identidad<number>(5);
const texto = identidad<string>("Hola");

function primero<T>(arr: T[]): T {
    return arr[0];
}

const primeroNumero = primero([10, 20, 30]);
const primeroTexto = primero(["a", "b", "c"]);