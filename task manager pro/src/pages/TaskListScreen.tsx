import { useNavigate } from "react-router-dom";
import { TaskSearcher } from "../components/taskSearch";
import FloatingActionButton from "../components/floatingActionButton";

export const TaskListScreen = () => {
    const navigate = useNavigate();

    const handleNew = () => {
        navigate("/tmp/new-task");
    }

    return (
        <div>
            <TaskSearcher />
            <FloatingActionButton onClick={handleNew} />
        </div>
    )
}