export{}

interface User {
  id: number;
  name: string;
  email: string;
}

async function getUsers(): Promise<User[]> {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
            throw new Error(`Error en la petición: ${res.status}`);
        }

        const data: User[] = await res.json() as User[];
        return data;
    } catch (error) {
        console.error("Hubo un fallo al obtener los posts:", error);
        throw error;
    }
 
}

getUsers().then(users => {
  console.log(users[0].email);
});