import type {  User } from "../types/auth";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


export const LoginForm = () => {
    const { state, dispatch } = useAuth();
    const navigate = useNavigate();

    const handleUserNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_USER", payload: e.target.value });
    };

    const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_PASS", payload: e.target.value });
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START" });

        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const storedUsers = JSON.parse(localStorage.getItem(state.username) || "[]");
            
            const foundUser = storedUsers.find(
                (u: User) => 
                    u.name === state.username &&
                    u.password === state.password
            );

            if(!foundUser) {
                throw new Error("Usuario o contraseña incorrectos");
            }

            dispatch({ type: "LOGIN_SUCCESS", payload: foundUser });
            navigate("/tmp");

        } catch(err) {
            dispatch({ type: "LOGIN_ERROR", payload: (err as Error).message });
        }
    };

    return (
        <form onSubmit={handleSubmit} style={ { display: "flex", flexDirection: "column"}}>
            <label htmlFor="userName">Usuario:</label>
            <input id="userName" type="text" placeholder="Nombre de usuario" value={state.username} onChange={handleUserNameChange} />
            <label htmlFor="pass">Contraseña:</label>
            <input id="pass" type="password" placeholder="Contraseña" value={state.password} onChange={handlePassword} />
            <button type="submit">Entrar</button>

            {state.error && <p style={{ color: "red" }}>{state.error}</p>}
        </form>
    )
}