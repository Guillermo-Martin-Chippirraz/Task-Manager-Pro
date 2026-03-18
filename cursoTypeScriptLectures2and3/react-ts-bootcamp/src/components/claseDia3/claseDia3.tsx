/* 
1. useState:
1.1. ¿Qué es <<estado>> en React?
El estado actúa como la memoria de un componente.
Un componente sin etado es como una función pura:
se introduce unos valores, devuelve otros, pero no permanecen.

Un componente con estado recuerda cosas entre renderizados.

Ejemplo mental:
> Tenemos un contador en pantalla.
> Hago clic en <<+>>.
> El número sube de 0 a 1.
> Ese <<1>> tiene que guardarse en algún sitio para que React lo vuelva a renderizar.
Ese sitio es el estado.

1.2. ¿Qué hace useState?
useState es un hook que da:
> un valor actual (el estado)
> una función para cambiarlo

Sintaxis básica:
const [valor, setValor] = useState(estadoInicial);

Por ejemplo:
const [count, setCount] = useState(0);

Aquí:
> count --> es el valor actual del estado (empieza en 0)
> setCount --> es una función que solicita a React cambiar el estado y volver a renderizar.
> 0 --> es el valor inicial.

Cuando se llama:
setCount(1);

React hace dos cosas:
1. Actualiza internamente el valor del estado a 1.
2. Vuelve a renderizar el componente con count = 1.

1.3. ¿Qué significa <<estado tipado>>?
Hasta ahora hemos hablado de estado <<a secas>>.

En TypeScript, todo tiene tipo, también el estado.

Al escribir:
const [count, setCount] = useState(0);

TypeScript infiere:
> count es de tipo number.
> setCount es de tipo (nuevoValor: number) => void.

Eso es un estado tipado:
el valor del estado tiene un tipo concreto, y TypeScript protege de usarlo mal.

Ejemplo de error:
setCount("hola"); // Error: "hola" no es un number.

1.4. Formas de tipar useState
Hay dos formas:

1.4.1. Dejar que TypeScript lo infiera:
const [count, setCount] = useState(0); // TS infiere: number
const [texto, setTexto] = useState("hola"); // TS infiere: string
const [activo, setActivo] = useState(true); // TS infiere: boolean

Esto es perfecto cuando el valor inicial deja claro el tipo.

1.4.2. Especificar el tipo explícitamente:
Útil cuando:
> El valor inicial es null.
> El valor inicial es [].
> El tipo es más complejo.

Ejemplo:
const [nombre, setNombre] = useState<string | null>(null);

Aquí se le dice que el estado puede ser un string o null.

Otro ejemplo:

interface User {
    id: number;
    name: string;
}

const [user, setUser] = useState<User | null>(null);

1.5. Estado tipado con objetos
Muy típico en formularios.

interface FormData {
    nombre: string;
    email: string;
}
    
const [form, setForm] = useState<FormData>({
    nombre: "",
    email: ""
});

Aquí:
> form es un objeto con { nombre: string; email: string }
> setForm solo acepta objetos de ese tipo.

Si se intenta:
setForm({ nombre: "Luisi" }); // falta email

TypeScript informa.

1.6. Estado tipado con arrays
Ejemplo típico: lista de usuarios.

interface User {
    id: number;
    name: string;
}

const [users, setUsers] = useState<User[]>([]);

> users es un array de User.
> setUsers solo acepta User[].

Si se hace:
setUsers([{ id: 1, name: "Paca" }]); // bien
setUsers([{ id: 1 }]); // falta name

1.7. Estado que puede ser varias cosas (union types)

A veces el estado puede ser de más de un tipo.

Ejempo: estado de una petición:
type Status = "idle" | "loading" | "success" | "error";

const [status, setStatus] = useState<Status>("idle");

Aquí:
> status sólo puede ser "idle" | "loading" | "succes" | "error".
> Si se intenta setStatus("done") --> error.

Esto ayuda a evitar estados imposibles.

1.8. ¿Cómo funciona setState?
Hay dos formas de usar setState (la función que da useState):

1.8.1. Pasando el valor directamente:
setCount(5);
setNombre("Guillermo");
setForm({ nombre: "Juan", email: "j@example.com" });

React:
> Guarda ese valor.
> Vuelve a renderizar.

1.8.2. Pasando una función que recibe el estado anterior:

Muy importante cuando el nuevo estado depende del anterior.

setCount((prev) => prev + 1);

Aquí:
> prev es el valor anterior de count
> se devuelve el nuevo valor.
Esto es más seguro cuando hay varias actualizaciones seguidas.

1.9. Ejemplos completos
*/

import { useState, useEffect } from "react";

function Contador() {
    const [count, setCount] = useState<number>(0);

    const handleClick = () => {
        setCount(count + 1);
        // o mejor:
        // setCount(prev => prev + 1);
    };

    return (
        <div>
            <p>Valor: {count}</p>
            <button onClick={handleClick}>Sumar</button>
        </div>
    );
}

export default Contador;

interface FormData {
    nombre: string;
    email: string;
}

function Formulario() {
    const [form, setForm] = useState<FormData>({
        nombre: "",
        email: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Enviado: ", form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="nombre" onChange={handleChange} />
            <input name="email" onChange={handleChange} />
            <button type="submit">Enviar</button>
        </form>
    );
}

export{Formulario};

/*
Aquí el estado:
> Está tipado con FormData.
> Sólo puede tener nombre y email como strings.

1.10. Errores típicos con useState y estado tipado:

    1. No tipar cuando el inicial es null:
        const [user, setUser] = useState(null); // TS infiere: any

        Mejor:
        const [user, setUser] = useState<User | null>(null);

    2. Mezclar tipos sin declararlo:
        const [valor, setValor] = useState(0);
        setValor("hola"); // Error

        Si se desea que pueda ser número o string:
        const [valor, setValor] = useState<number | string>(0);
    
    3. Tratar el estado como si fuera mutable:
        const [form, setForm] = useState<FormData>({ nombre: "", email: "" });
        form.nombre = "Pepito"; // No hacer esto

        Siempre:
        setForm({ ...form, nombre: "Pepito" });

1.11. ¿Cómo pensar en useState mentalmente?
Propuesta de imagen mental:
> Cada vez que React renderiza un componente, vuelve a ejecutar su función.
> Pero React guarda internamente un contenido para cada useState.
> Cuando se llama a useState:
    > Si es la primera vez, usa el valor inicial.
    > Si no, devuelve lo que guardó en el contenido.
> Cuando se llama a setState:
    > React cambia el contenido.
    > Vuelve a ejecutar el componente.
    > Devuelve el nuevo valor.
El tipo (number, string, User[], etc.) es simplemente la forma de ese contenido.

1.12. Resumen rápido
> El estado es la memoria del componente.
> useState da un valor y una función para cambiarlo.
> Un estado tipado es un estado al que TypeScript le conoce el tipo.
> Se puede tipar:
    > valores simples (number, string, boolean)
    > objetos (FormData, User)
    > arrays (User[])
    > uniones ("idle" | "loading" | "error")
> setState puede recibir:
    > un valor
    > una función que recibe el estado anterior

2. useEffect
2.1. ¿Qué es un efecto?
En React, un efecto es código que se ejecuta cuando React ha terminado de 
renderizar.
Piénsese en esto:
> El render es <<pintar la UI>>.
> El efecto es <<hacer cosas después de pintar>>.

Ejemplos típicos de efectos:
> hacer fetch a una API
> suscribirse a un evento
> leer del localStorage
> actualizar el título del documento
> ejecutar un temporizador

React ofrece useEffect para eso.

2.2. Sintaxis básica
useEffect(() => {
    // código del efecto
})

Pero así no debería usarse nunca, porque se ejecuta en cada render.

La forma correcta siempre incuye dependencias:
useEffect(() => {
    // código del efecto
}, [dependencias]);

2.3. ¿Qué son las dependencias?
El segundo argumento de useEffect es un array:
useEffect(() => {
    // ...
}, [a, b, c]);

React interpreta esto así:
<<Ejecutar este efecto cuando cambie cualquiera de estas dependencias.>>

Ejemplos:
    · Sin dependencias -> se ejecuta en cada render
        useEffect(() => {
            console.log("Me ejecuto SIEMPRE");
        });
    · Array vacío -> se ejecuta sólo al montar
        useEffect(() => {
            console.log("Sólo al montar");
        }, []);
    · Con dependencias -> se ejecuta cuando cambian
        useEffect(() => {
            console.log("count cambió");
        }, [count]);

2.4. Ciclo de vida REAL de un componente con useEffect
React no tiene <<componentDidMount>> ni <<componentDidUpdate>> en funciones.
Pero useEffect simula ese comportamiento.
· Montaje (cuando aparece en pantalla)
    Se ejecutan todos los efectos con [].
· Actualización (cuando cambia el estado o props)
    Se ejecutan los efectos cuyas dependencias cambiaron.
· Desmontaje (cuando desaparece de pantalla)
    Se ejecutan las funciones de limpieza (return () => { ... }).

2.5. Limpieza de efectos (cleanup)
Si un efecto crea algo que deba limpiarse (intervalos, listeners...), React permite 
devolver una función:
useEfect(() => {
    const id = setInterval(() => {
        console.log("tick");
    }, 1000);

    return () => {
        clearInterval(id); //limpieza
    };
}, []);

React ejecuta la limpieza:
· antes de desmontar el componente
· antes de ejecutar el efecto de nuevo (si cambian dependencias)

2.6. Tipado de useEffect
useEffect no necesita tipado explícito.

Porque:
· No recibe parámetros
· No devuelve nada (salvo una función opcional)
· TypeSctipt lo infiere perfectamente
Ejemplo:

useEffect(() => {
    console.log("Hola");
}, []);

No hace falta:
useEffect<void>(() => { ... }); // incorrecto

Lo único que se tipa es lo que se usa dentro del efecto
Ejemplo:
interface User {
    id: number;
    name: string;
}

const [users, setUsers] = useState<User[]>([]);

Dentro del efecto:
useEffect(() => {
    fetch("...")
        .then(res => res.json())
        .then((data: User[]) => setUsers(data));
}, []);

El tipado está en User[], no en useEffect.

2.7. Ejemplos prácticos


//Ejemplo 1 - Efecto que se ejecuta una vez (montaje)
useEffect(() => {
    console.log("Componente montado");
}, []);

//Ejemplo 2 - Efecto que depende de un estado
const [count, setCount] = useState(0);

useEffect(() => {
    console.log("count cambió:", count);
}, [count]);

//Ejemplo 3 - Efecto con fetch tipado
interface User {
    id: number;
    name: string;
}

const [users, setUsers] = useState<User[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchUsers = async () => {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data: User[] = await res.json();
        setUsers(data);
        setLoading(false);
    };

    fetchUsers();
}, []);

//Ejemplo 4 - Efecto con limpieza
useEffect(() => {
    const id = setInterval(() => {
        console.log("tick");
    }, 1000);

    return () => clearInterval(id);
}, []);

//Ejemplo 5 - Efecto que depende de varios valores
useEffect(() => {
    console.log("a o b cambiaron");
}, [a, b]);


2.8. Errores típicos con dependencias
    Error 1 - No poner dependencias:
        useEffect(() => {
            setCount(count + 1);    
        });
        Esto crea un bucle infinito.
    Error 2 - Poner dependencias de más:
        useEffect(() => {
            fetchData();
        }, [fetchData()]); // si fetchData se recrea en cada render -> bucle
        Solución: envolver en useCallback
    Error 3 - Poner dependencias de menos:
        userEffect(() => {
            console.log(user.name);
        }, []); // user.name no está en dependencias
        Esto puede causar inconsistencias.

2.9. Regla de oro
Todo lo que se use dentro del efecto debe estar en las dependencias.
Excepto:
> valores constantes
> funciones de React (setState)
> refs (useRef)

2.10. Resumen final
useEffect permite:
> ejecutar código después del render
> reaccionar a cambios de estado/props
> hacer fetch
> suscribirse a eventos
> limpiar recursos
Las dependencias controlan cuándo se ejecuta el efecto.
El tipado se hace dentro del efecto, no en useEffect.

3. Consumo de APIs reales
3.1. ¿Qué significa <<consumir una API>> en React?
Cuando se habla de <<consumir una API>> en React, en realidad, se habla de:
    1. Pedir datos a un servidor (con fetch, axios, etc).
    2. Esperar la respuesta (es asíncrono).
    3. Guardar esos datos en el estado.
    4. Mostrar en la UI:
        > mientras esperamos -> loading
        > si falla -> error
        > si va bien -> los datos
React no tiene nada <<mágico>> para APIs:
lo que hace es re-renderizar cuando el estado cambia.

3.2. Piezas básicas que siempre van a usar
En casi cualquier consumo de API en REACT + TS se va a ver:
> useState -> para guardar:
    > los datos
    > el estado de carga (loading)
    > el error (error)
> useEffect -> para lanzar la petición cuando el componente se monta
> fetch (o axios) -> para hacer la petición HTTP
> interfaces -> para tipar la respuesta

Vamos a construirlo paso a paso.

3.3. Tipar la respuesta de la API
Supóngase esta API:
GET https://jsonplaceholder.typicode.com/posts
Devuelve algo así:
[
  {
    "userId": 1,
    "id": 1,
    "title": "título",
    "body": "contenido"
    }
]

En TypeScript, se representa con una interfaz:
interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

Esto es clave:
no se trabaja con <<cualquier cosa>>, se trabaja con Post.

3.4. Estados necesarios: datos, loading, error
En el componente:
const [posts, setPosts] = useState<Post[]>([]);
const [loading, setLoading] = useState<boolean>(true);
const [error, setError] = useState<string | null>(null);

> posts -> los datos que vienen de la API
> loading -> true mientras se espera
> error -> mensaje de error si algo falla, o null si no hay error
Esto permite controlar qué mostrar en cada momento.

3.5. Hacer la petición con useEffect
Se desea que la petición se haga:
> una sola vez, cuando el componente se monta.
Eso es exactamente lo que hace:
useEffect(() => {
    // aquí va el fetch
}, []);
El [] significa:
<<Ejecutar este efecto sólo al montar>>.

3.6. Versión con fetch + promesas
Escríbase el efecto completo:
useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response) => {
            if (!response.ok) {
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

¿Qué está pasando aquí?
    1. fetch(...) -> lanza la petición.
    2. .then(response => ...) -> cuando llega la respuesta:
        > si response.ok es false, se lanza un error.
        > si va bien, hacemos response.json().
    3. .then((data: Post[]) => ...) -> cuando se tienen los datos:
        > se tipan como Post[].
        > se guardan en posts.
        > se pone loading a false.
    4. .catch((err: Error) => ...) -> si algo falla:
        > se guarda el mensaje de error.
        > se pone loading a false.
Hay que fijarse en algo importante:
siempre ponemos setLoading(false) tanto en éxito como en error.

3.7. Versión con asyn/await (más limpia)
Misma lógica, pero más legible:
useEffect(() => {
    const fetchPosts = async () => {
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            
            if (!response.ok) {
                throw new Error("Error al obtener lo posts");
            }
                
            const data: Post[] = await response.json();
            setPosts(data);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };
    
    fetchPosts();
}, []);

Detalles importantes:
> try/catch/finally:
    > try -> si todo va bien
    > catch -> si algo falla
    > finally -> se ejecuta siempre (perfecto para setLoading(false))
> (err as Error) -> se le dice a TypeScript: <<trata err como un Error>>.

3.8. Renderizado condicional: loading, error, datos
Ahora que se tiene:
> posts
> loading
> error
Podemos decidir qué mostrar:
if (loading) {
    return <p>Cargando...</p>;
}
if (error) {
    return <p>Error: {error}</p>
}

return (
    <ul>
        {posts.map((post) => (
            <li key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
            </li>
        ))}
    </ul>
);

Esto es muy legible:
    1. Si está cargando -> solo mostramos <<Cargando...>>.
    2. Si hay error -> solo mostramos el error.
    3. Si todo va bien -> mostramos la lista.

9. Componente completo, bien hacho y tipado
*/

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

const ListaPosts = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = aync () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts");

                if (!response.ok) {
                    throw new Error("Error al obtener los posts");
                }

                const data: Post[] = await response.json();
                setPosts(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return <p>Cargando...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <ul>
            {posts.map((post) => (
                <li key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </li>
            ))}
        </ul>
    );
};

export {ListaPosts};

/*
10. Por qué este patrón es tan importante
Este patrón:

datos + loading + error

useEffect con []

try/catch/finally

interfaces para tipar la respuesta

es el estándar de facto en React + TS.

Lo vas a repetir una y otra vez:

usuarios

productos

posts

comentarios

etc.

Si dominas esto, estás preparado para:

paginación

filtros

búsquedas

reintentos

abortar peticiones

11. Errores típicos que conviene evitar
❌ 1. No manejar loading
Si no tienes loading, la UI puede mostrar cosas raras mientras esperas.

❌ 2. No manejar error
Si no tienes error, el usuario no sabe qué ha pasado si algo falla.

❌ 3. No tipar la respuesta
ts
const data = await response.json(); // any
Esto hace que pierdas toda la ayuda de TypeScript.

Mejor:

ts
const data: Post[] = await response.json();
❌ 4. Hacer fetch fuera de useEffect
tsx
const ListaPosts = () => {
  fetch("..."); // ❌ se ejecuta en cada render
  return ...
};
Esto puede crear bucles infinitos.

12. Resumen en corto
Cuando consumes una API en React + TS:

Defines una interfaz para los datos.

Creas estados para:

datos

loading

error

Usas useEffect con [] para hacer la petición al montar.

Usas try/catch/finally o .then/.catch.

Tipas la respuesta (Post[], User[], etc.).

Renderizas según:

loading

error

datos
*/