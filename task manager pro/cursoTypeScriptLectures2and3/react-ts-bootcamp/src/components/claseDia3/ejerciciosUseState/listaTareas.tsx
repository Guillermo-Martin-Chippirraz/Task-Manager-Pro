import { useState } from "react";

interface Tarea {
    id: number;
    texto: string;
}

const ListaTareas = () => {
    const [tareas, setTareas] = useState<Tarea[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        const input = e.currentTarget.previousElementSibling as HTMLInputElement;
        setTareas([...tareas, {
            id: tareas.length + 1,
            texto: input.value
        }])
        input.value = "";
    }

    return (
        <div>
            <input type="text" name="texto" />
            <button onClick={handleClick}>Añadir</button>
            <ul>
                {tareas.map(tarea => (
                    <li key={tarea.id}>{tarea.texto}</li>
                ))}
            </ul>
        </div>
    );
}

export default ListaTareas;

/*
Solución:
import { useState } from "react";

interface Tarea {
    id: number;
    texto: string;
}

const ListaTareas = () => {
    const [tareas, setTareas] = useState<Tarea[]>([]);
    const [texto, setTexto] = useState<string>("");
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTexto(e.target.value);
    };
    
    const handleClick = () => {
        if (texto.trim() === "") return; //evita tareas vacías
        
        const nuevaTarea: Tarea = {
            id: tareas.length + 1,
            texto: texto
        };
        
        setTareas([...tareas, nuevaTarea]);
        setTexto(""); //limpia el input
    };
    
    return (
        <div>
            <input
                type="text"
                name="texto"
                value={texto}
                onChange={handleChange}
            />
            <button onClick={handleClick}>Añadir</button>
            
            <ul>
                {tareas.map((tarea) => (
                            <li key={tarea.id}>{tarea.texto}</li>
                        )
                    )
                }
            </ul>
        </div>
    );
};

export default ListaTareas;
Puntuación: 7/10
Observaciones:
    Problema 1 - Acceder al input con previousElementSibling:
        Esto funciona, pero no es una práctica correcta en React.
        > React quiere que los inputs estén controlados por estado.
        > Acceder al DOM manualmente rompe el patrón de React.
        > Si se cambia el orden de los elementos, se rompe.
        No afecta a que funcione, pero sí a la calidad del código.
    
    Problema 2 - El input no está controlado
        El input debería tener su propio estado:
        const [texto, setTexto] = useState("");
        Y actualizarlo con onChange.

        Esta versión funciona, pero no es la forma recomendada.

    Problema 3 - No se valida si el input está vacío
        Si se pulsa <<Añadir>> con el input vacío, añade una tarea vacía.
*/