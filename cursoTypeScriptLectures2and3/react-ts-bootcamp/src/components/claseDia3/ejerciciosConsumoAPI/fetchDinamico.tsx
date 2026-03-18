import { useEffect, useState } from "react";

interface User {
    id: number;
    name: string;
    email: string;
}

const FetchDinamico = () => {
    const [userId, setUserId] = useState<number>(1);
    const [user, setUser] = useState<User | null>({
        id: 0,
        name: '',
        email: '',
    });

    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newUserId = parseInt(e.target.value);
        setUserId(newUserId);
        setLoading(true);
        setError(null);
        setUser(null);
    }
    
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
                if(!response.ok) {
                    throw new Error("Error al obtener el usuario");
                }
                const userData: User = await response.json();
                setUser(userData);
                
            }  catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, [userId]);

    return (
        <div>
            <input type="number" placeholder="userID" onChange={handleChange} />
            {loading && <p>Cargando...</p>}
            {error && <p style={{color: 'red'}}>{error}</p>}
            {user && (
                <div>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                </div>
            )}

        </div>
    )
}

export default FetchDinamico;

/*
Puntuación: 9/10
Observación: Inicializa:
    const [user, setUser] = useState<User | null>({
        id: 0,
        name: '',
        email: '',
    });
Esto no es un User | null, es un User vacío.

Lo correcto sería:
    const [user, setUser] = useState<User | null>(null);

Porque:
> null indica “no hay usuario todavía”.
> Un objeto vacío puede confundir la UI.
> Ya haces setUser(null) al cambiar el input, así que es coherente.
*/