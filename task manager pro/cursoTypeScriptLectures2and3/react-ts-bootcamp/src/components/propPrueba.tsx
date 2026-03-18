//Esta interface actúa como una nueva etiqueta cuyos atributos se deben invocar al crearla.
interface SaludoProps {
    nombre: string;
    edad: number;
}

//Creamos una función que será la etiqueta con la información que necesitamos
function Saludo({ nombre, edad }: SaludoProps) {
    return <p>Hola {nombre}, tienes {edad} años</p>;
}

//La exportamos
export default Saludo;

//Para usarla simplemente escribimos <Saludo nombre="cadena" edad=numero>. Si el tipo de los atributos es incorrecto, el programa falla