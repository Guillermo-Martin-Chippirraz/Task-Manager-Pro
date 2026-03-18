import { useState, useEffect } from "react";

interface User {
    id: number;
    name: string;
    email: string;
}

const FetchConRecarga = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = async () => {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            if (!response.ok) {
                throw new Error("Error al obtener los usuarios");
            }
            const data: User[] = await response.json();
            setUsers(data);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    const handleReload = () => {
        setLoading(true);
        setError(null);
        setUsers([]);
        fetchUsers();
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    
    if (loading) {
        return <p>Cargando...</p>
    } else if (error !== null) {
        return <p> Error: {error}</p>
    } else {
        return (
            <div>
                <ul>
                    {users.map(user => (
                        <li key={user.id}>
                            {user.name} - {user.email}
                        </li>
                    ))}
                </ul>
                <button onClick = {handleReload}>Recargar</button>
            </div>
        )
    }
}

export default FetchConRecarga;

// Puntuación: 10/10