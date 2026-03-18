import { useNavigate } from "react-router-dom";
import type { Task } from "../types/tasks";
import { useCallback } from "react";
import { deleteTask } from "../services/taskService";

interface Props {
    task: Task;
    onDeleted: () => void;
}

export const TaskCard = ({ task, onDeleted }: Props) => {
    const navigate = useNavigate();

    const handleEdit = () => {
        navigate(`/app/edit/${task.id}`);
    };

    const handleDelete = useCallback(() => {
        deleteTask(task.id);
        onDeleted();
    }, [task.id, onDeleted]);

    return (
        <article
            style={{
                padding: "14px 16px",
                borderRadius: "12px",
                backgroundColor: "rgba(15,23,42,0.9)",
                border: "1px solid rgba(148,163,184,0.3)",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
            }}
        >
            <header
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                }}
            >
                <h3 style={{ fontSize: "15px", fontWeight: 600 }}>{task.title}</h3>
                <span
                    style={{
                        fontSize: "11px",
                        padding: "2px 8px",
                        borderRadius: "999px",
                        backgroundClip: task.isComplete
                            ? "rgba(34,197,94,0.4)"
                            : "1px solid rgba(148,163,184,0.4)",
                    }}
                >
                    {task.isComplete ? "Completada" : "Pendiente"}
                </span>
            </header>

            <p style={{ fontSize: "13px", color: "#cbd5f5"}}>{task.content}</p>
            
            <footer
                style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: "8px",
                    marginTop: "6px",
                }}
            >
                <button
                    onClick={handleEdit}
                    style={{
                        fontSize: "12px",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        border: "1px solid rgba(129,140,248,0.7)",
                        backgroundColor: "transparent",
                        color: "#a5b4fc",
                        cursor: "pointer",
                    }}
                >
                    Editar
                </button>
                <button
                    onClick={handleDelete}
                    style={{
                        fontSize: "12px",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        border: "1px solid rgba(248,113,113,0.7)",
                        backgroundColor: "transparent",
                        color: "#fecaca",
                        cursor: "pointer",
                    }}
                >
                    Borrar
                </button>
            </footer>
        </article>
    );
};