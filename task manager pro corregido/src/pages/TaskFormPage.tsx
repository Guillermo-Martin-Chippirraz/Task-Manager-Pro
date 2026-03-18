import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import type { Task } from "../types/tasks";
import { getTaskbyId, updateTask, getTasks, addTask } from "../services/taskService";
import { useAuth } from "../context/AuthContext";

const TaskFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { state } = useAuth();

    const isEditing = Boolean(id);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (isEditing) {
            const existing = getTaskbyId(Number(id));
            if(existing) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setTitle(existing.title);
                setContent(existing.content);
                setIsComplete(existing.isComplete);
            }
        }
    }, [id, isEditing]);

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();

        if(!state.user) {
            navigate("/");
            return;
        }

        if (isEditing) {
            const updated: Task = {
                id: Number(id),
                title,
                content,
                isComplete,
                userId: state.user.id,
            };
            updateTask(updated);
        } else {
            const tasks = getTasks();
            const nextId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;
            const newTask: Task = {
                id: nextId,
                title,
                content,
                isComplete: false,
                userId: state.user.id,
            };
            addTask(newTask);
        }

        navigate("/app");
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                maxWidth: "480px",
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                backgroundColor: "rgba(15,23,42,0.9)",
                borderRadius: "16px",
                padding: "20px 18px",
                border: "1px solid rgba(148,163,184,0.4)",
            }}
        >
            <h2 style={{ fontSize: "18px", fontWeight: 600 }}>
                {isEditing ? "Editar tarea" : "Nueva tarea"}
            </h2>

            <label style={{ fontSize: "13px" }} htmlFor="title">
                Título
            </label>
            <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                style={{
                    padding: "8px 10px",
                    borderRadius: "999px",
                    border: "1px solid rgba(148,163,184,0.6)",
                    backgroundColor: "rgba(15,23,42,0.8)",
                    color: "#e5e7eb",
                    fontSize: "13px",
                }}
            />

            <label style={{ fontSize: "13px" }} htmlFor="content">
                Descripción
            </label>
            <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={4}
                style={{
                    padding: "8px 10px",
                    borderRadius: "12px",
                    border: "1px solid rgba(148,163,184,0.6)",
                    backgroundColor: "rgba(15,23,42,0.8)",
                    color: "#e5e7eb",
                    fontSize: "13px",
                    resize: "vertical",
                }}
            />

            {isEditing && (
                <label
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "13px",
                    }}
                >
                    <input
                        type="checkbox"
                        checked={isComplete}
                        onChange={(e) => setIsComplete(e.target.checked)}
                    />
                    Marcar como completada
                </label>
            )}

            <div
                style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: "8px",
                    marginTop: "8px",
                }}
            >
                <button
                    type="button"
                    onClick={() => navigate("/app")}
                    style={{
                        padding: "8px 14px",
                        borderRadius: "999px",
                        border: "1px solid rgba(148,163,184,0.6)",
                        backgroundColor: "transparent",
                        color: "#e5e7eb",
                        cursor: "pointer",
                    }}
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    style={{
                        padding: "8px 14px",
                        borderRadius: "999px",
                        border: "none",
                        background: "linear-gradient(135deg, #4f46e5, #6366f1)",
                        color: "#e5e7eb",
                        fontWeight: 600,
                        cursor: "pointer",
                    }}
                >
                    {isEditing ? "Guardar cambios" : "Crear tarea"}
                </button>
            </div>
        </form>
    );
};

export default TaskFormPage;