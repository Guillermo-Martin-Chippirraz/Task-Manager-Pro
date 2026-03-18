import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext"
import type { Task } from "../types/tasks";
import { getTasks } from "../services/taskService";
import { TaskCard } from "./TaskCard";

export const TaskSearcher = () => {
    const { state } = useAuth();
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<"all" | "done" | "pending">(
        "all"
    );
    const [tasks, setTasks] = useState<Task[]>([]);

    const reload = () => {
        setTasks(getTasks());
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        reload();
    }, []);

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            if (task.userId !== state.user?.id) return false;
            if (!task.title.toLowerCase().includes(query.toLowerCase())) return false;
            if (statusFilter === "done" && !task.isComplete) return false;
            if (statusFilter === "pending" && task.isComplete) return false;
            return true;
        });
    }, [tasks, query, statusFilter, state.user?.id]) 

    return (
        <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input
                    id="searcher"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar por título..."
                    style={{
                        flex: 1,
                        padding: "8px 12px",
                        borderRadius: "999px",
                        border: "1px solid rgba(148,163,184,0.6)",
                        backgroundColor: "rgba(15,23,42,0.8)",
                        color: "#e5e7eb",
                        fontSize: "13px",
                    }}
                />
                <select
                    value={statusFilter}
                    onChange={(e) => 
                        setStatusFilter(e.target.value as "all" | "done" | "pending")
                    }
                    style={{
                        padding: "8px 10px",
                        borderRadius: "999px",
                        border: "1px solid rgba(148,163,184,0.6)",
                        backgroundColor: "rgba(15,23,42,0.8)",
                        color: "#e5e7eb",
                        fontSize: "13px",
                    }}
                >
                    <option value="all">Todas</option>
                    <option value="pending">Pendientes</option>
                    <option value="done">Completadas</option>
                </select>
            </div>

            <section
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                    gap: "12px",
                    marginTop: "4px",
                }}
            >
                {filteredTasks.length === 0 && (
                    <p style={{fontSize: "13px", color: "#9ca3af"}}>
                        No hay tareas que coincidan con la búsqueda.
                    </p>
                )}
                {filteredTasks.map((task) => (
                    <TaskCard key={task.id} task={task} onDeleted={reload} />
                ))}
            </section>
        </section>
    );
};