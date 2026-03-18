import { useNavigate } from "react-router-dom";
import { TaskSearcher } from "../components/TaskSearcher";
import FloatingActionButton from "../components/FloatingActionButton";
import { useCallback } from "react";

const TaskListScreen = () => {
    const navigate = useNavigate();

    const handleNew = useCallback(() => {
        navigate("/app/new");
    }, [navigate]);

    return (
        <div style={{ position: "relative", paddingBottom: "60px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px" }}>
                Tus tareas
            </h2>
            <TaskSearcher />
            <FloatingActionButton onClick={handleNew} />
        </div>
    );
};

export default TaskListScreen;