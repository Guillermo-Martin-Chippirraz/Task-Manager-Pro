import { useEffect, useState } from "react";

interface Post {
    id: number;
    title: string;
    body: string;
}

const FetchBasico = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => {
                if(!response.ok) {
                    throw new Error("Error al obtener los posts");
                }
                return response.json();
            })
            .then((data: Post[]) => {
                setPosts(data);
                setLoading(false);
            })
            .catch((err: Error) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    return <div>
        {loading && <p>Cargando...</p>}
        {error && <p>Error: {error}</p>}
        {!loading && !error && (
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        )}
    </div>;
}

export default FetchBasico;