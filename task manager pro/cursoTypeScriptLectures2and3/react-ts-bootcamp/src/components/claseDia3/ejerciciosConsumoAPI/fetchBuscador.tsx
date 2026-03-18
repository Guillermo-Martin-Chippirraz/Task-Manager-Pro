import { useEffect, useState } from "react";

interface Post {
    id: number;
    title: string;
    body: string;
}

const FetchBuscador = () => {
    const [query, setQuery] = useState<string>('');
    const [newQuery, setNewQuery] = useState<string>('');
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                if(query.trim() === ''){
                    throw new Error("El campo de búsqueda no puede estar vacío");
                } else {
                    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${query}`);
                    if(!response.ok) {
                        throw new Error("Error al obtener los posts");
                    }
                    const postsData: Post[] = await response.json();
                    setPosts(postsData);
                }
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        }
        fetchPosts();
    }, [query]);

    const onClick = () => {
        setLoading(true);
        setError(null);
        setPosts([]);
        setQuery(newQuery);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNewQuery(e.target.value);
    }

    return (
        <div>
            <input type="text" placeholder="Buscar por título" value={newQuery} onChange={handleChange} />
            <button onClick={onClick}>Buscar</button>
            {loading && <p>Cargando...</p>}
            {error && <p>Error: {error}</p>}
            {posts.length > 0 ? (
                <ul>
                    {posts.map(post => (
                        <li key={post.id}>
                            <h3>{post.title}</h3>
                            <p>{post.body}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                !loading && !error && <p>No se encontraron resultados</p>
            )}
        </div>
    )
}

export default FetchBuscador;

/*
Puntuación: 9.5/10
Observaciones: 
    1. loading inicial en true  
    El componente muestra “Cargando…” al montar aunque no se ha hecho ninguna búsqueda.
    No es un error funcional, pero no es lo ideal.

    Lo correcto sería:
        const [loading, setLoading] = useState<boolean>(false);

    2. El efecto se ejecuta al montar porque depende de query (que empieza en '').
Esto provoca un error inicial (“El campo de búsqueda no puede estar vacío”).
Funciona, pero no es la UX ideal.

Solución profesional:
    if (query.trim() === '') return;
dentro del efecto, antes del fetch.
*/