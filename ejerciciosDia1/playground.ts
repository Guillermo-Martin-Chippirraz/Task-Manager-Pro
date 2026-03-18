export{};

let cadenaDeTexto:string = "Cadena de texto";
let numero:number = 0.0;
let booleano: boolean = true;
let indefinido1: undefined = undefined;
let nulo1: null = null;
let cualquiera1: any = 1;

let arrayDeStrings: string[] = ["Primer string", "Segundo string", "Tercer string", "...", "Enésimo string"];
let arrayDeNumeros: Array<number> = [0, 1.1, 2.2, 3.3];

interface Producto {
    id: string | number,
    nombre: string,
    precio: number,
    stock: number,
    enStock: boolean
}

function venta(p: Producto, c: number): string {
    if (c <= p.stock) {
        if (c == p.stock) p.enStock = false;
        return `Usted ha comprado ${c} ${p.nombre}(s) por un precio de ${c*p.precio}.`;
    } else {
        return `No existe esa cantidad de dicho producto en stock`;
    }
}

function narrower(param: string | number): any {
    if(typeof param === "string")
        return param.toLowerCase();
    else return param.toFixed(0);
}

function envolver<T> (valor: T): string {
    return `{ ${valor}: ${typeof valor} }`;
}

console.log(envolver(7));
console.log(envolver(true));