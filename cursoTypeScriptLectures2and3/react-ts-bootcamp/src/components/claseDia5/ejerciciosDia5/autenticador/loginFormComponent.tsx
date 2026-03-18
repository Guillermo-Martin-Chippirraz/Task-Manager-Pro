import type { User } from "./auth";
import { useAuth } from "./LoginContext"

export const LoginForm = () => {
    const { dispatch } = useAuth();
    
    const handleUserNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch( {type: "SET_USERNAME", payload: e.target.value });
    }

    const handlePassword = (e:React.ChangeEvent<HTMLInputElement>) => {
        dispatch( {type: "SET_PASSWORD", payload: e.target.value });
    }

    const handleSubmmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START" });

        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            if(!response.ok) {
                throw new Error("El usuario no se ha podido encontrar.");
            }
            const newUser: User | null = await response.json();
            dispatch({ type: "LOGIN_SUCCESS", payload: newUser });
        } catch (err) {
            dispatch({ type: "LOGIN_ERROR", payload: (err as Error).message });
        }
    }


    return (
        <form onSubmit={handleSubmmit}>
            <input type="text" name="username" onChange={handleUserNameChange} />
            <input type="password" name="password" onChange={handlePassword} />
            <button type="submit">Loguearse</button>
        </form>
    )
}