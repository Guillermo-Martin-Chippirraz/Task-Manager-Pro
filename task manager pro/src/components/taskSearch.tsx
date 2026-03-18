import { useState } from "react"
import { useAuth } from "../context/AuthContext";
import type { Task } from "../types/tasks";
import { TaskCard } from "./taskCard";

export const TaskSearcher = () => {
    const [query, setQuery] = useState<string>("");
    const user = useAuth().state;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(
            e.target.value
        );
    };

    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]") as Task[];
    const filteredTasks = tasks.filter(task =>
        task.user.id === user.user?.id &&
        task.title.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <section style={{ display: "flex", flexDirection:"column", gap: "10px"}}>
            <label htmlFor="searcher">Buscar:</label>
            <input id="searcher" type="text" value={query} onChange={handleChange} placeholder="Título de la tarea" />
            <hr/>
            <section style={{ gap: "20px"}}>
                {filteredTasks != null && filteredTasks.map(task => TaskCard(task))}
            </section>
        </section>
    )
}