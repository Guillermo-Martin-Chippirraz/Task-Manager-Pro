interface Tarea {
    id: number;
    texto: string;
    completada: boolean;
}

interface ListaTareasProps {
    tareas: Tarea[];
}

const ListaTareas = ({ tareas }: ListaTareasProps) => {
    const listTasks = tareas.map((tarea) => 
        <li>{tarea.texto}: {tarea.completada ? "Completada" : "Pendiente"}</li>
    );

    
    return (
        <ul>{listTasks}</ul>
    );
}

export default ListaTareas;