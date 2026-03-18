import { useNavigate } from "react-router-dom";

interface User {
    id: number;
    name: string;
}

const UserList = ({ users }: { users: User[] }) => {
    const navigate = useNavigate();

    const handleClick = (id: number) => {
        navigate(`/users/${id}`);
    };

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>
                    {user.name}{" "}
                    <button onClick={() => handleClick(user.id)}>
                        Ver detalle
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default UserList;