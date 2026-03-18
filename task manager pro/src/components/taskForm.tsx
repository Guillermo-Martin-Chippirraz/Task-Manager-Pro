import { useState } from "react"
import type { Task } from "../types/tasks"
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const TaskForm = (taskProp: Task) => {
    const navigate = useNavigate();
    const user = useAuth().state;
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]") as Task[];
    const nextId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;
    const [task, setTask] = useState<Task>({
        id: nextId,
        title: "",
        content: "",
        isComplete: false,
        user: user.user!
    });

    if (taskProp.id != 0) {
        setTask(
            taskProp
        )
    }

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTask({
            ...task,
            title: e.target.value
        });
    }

    const handleContentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTask({
            ...task,
            content: e.target.value
        });
    }

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const storedTasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");
        const existingTaskIndex = storedTasks.findIndex(t => t.id === task.id);

        if (existingTaskIndex >= 0) {
            storedTasks[existingTaskIndex] = task;
        } else {
            storedTasks.push(task);
        }
        
        navigate("/my-tasklist");
    }

    const handleCancel = () => {
        navigate("/my-tasklist");
    }

    return (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px"}}>
            <label htmlFor="title">Título:</label>
            <input id="title" type="text" value={task.title} onChange={handleTitleChange} required >{taskProp?.title}</input>
            <label htmlFor="content">Contenido:</label>
            <input id="content" type="text" value={task.content} onChange={handleContentChange} required >{taskProp?.content}</input>
            <button type="submit">Guardar</button>
            <button type="button" onClick={handleCancel}>Cancelar</button>
        </form>
    );
};

export default TaskForm;