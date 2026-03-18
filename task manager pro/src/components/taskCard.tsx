import { useNavigate } from "react-router-dom";
import type { Task } from "../types/tasks";

export const TaskCard = (task: Task) => {
    const navigate = useNavigate();

    const handleEdit = () => {
        navigate("/edit-task/" + task.title)
    }
    return (
        <div onClick={handleEdit}>
            <h5>{task.title}</h5>
            {task.isComplete && <input type="checkbox" checked/>}
            {!task.isComplete && <input type="checkbox" />}
            <p>{task.content}</p>
        </div>
    )
}