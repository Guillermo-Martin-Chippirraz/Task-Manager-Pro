import { useState } from "react"

interface Conteo{
    inicial: number
};

function Contador(num: number) {
    const [p, setText] = useState<Conteo> ({
        inicial: num
    });

    const handleClick = () => {
        setText({
            ...p,
            inicial: num + 1,
        });
        num = num + 1;
    };

    return <div>
        <button onClick={handleClick}>Aumentar</button>
        <p>Contador: {p.inicial}</p>
    </div>
}

export default Contador;

/* 
Solución:

import { useState } from "react";

interface ContadorProps {
    inicial: number;
}

const Contador = ({ inicial }: ContadorProps) => {
    const [valor, setValor] = useState(inicial);

    return (
        <div>
            <h3>Contador: {valor}</h3>
            <button onClick={() => setValor(valor + 1)}>Sumar</button>
            <button onClick={() => setValor(valor - 1)}>Restar</button>
        </div>
    );
};

export default Contador;

Puntuación: 4/10
Observaciones:
· La función recibe num: number en vez de { inicial }: Conteo
· Estás guardando un objeto en el estado cuando solo necesitas un número
· Estás modificando num directamente --> React no re-renderiza
· El contador no funciona correctamente porque el valor no se actualiza desde el estado
· El estado se actualiza mal(inicial: num + 1 en vez de valor + 1)
*/