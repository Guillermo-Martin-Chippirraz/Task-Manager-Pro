import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { Task } from "../types/tasks";

const TaskFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

  const taskToEdit = isEditing
    ? storedTasks.find((t: Task) => t.id === Number(id))
    : null;

  const [title, setTitle] = useState(taskToEdit?.title || "");
  const [description, setDescription] = useState(taskToEdit?.description || "");

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (isEditing) {
      const updated = storedTasks.map((t: Task) =>
        t.id === Number(id)
          ? { ...t, title, description }
          : t
      );
      localStorage.setItem("tasks", JSON.stringify(updated));
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description
      };
      const updated = [...storedTasks, newTask];
      localStorage.setItem("tasks", JSON.stringify(updated));
    }

    navigate("/tasks");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>{isEditing ? "Editar tarea" : "Nueva tarea"}</h1>

      <label htmlFor="title">Título</label>
      <input
        id="title"
        type="text"
        placeholder="Título"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <label htmlFor="content">Descripción</label>
      <textarea
        id="content"
        placeholder="Descripción"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <button type="submit">
        {isEditing ? "Guardar cambios" : "Crear tarea"}
      </button>
    </form>
  );
};

export default TaskFormPage;
