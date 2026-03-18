// Todo esto debe ir en diferentes documentos y/o carpetas, pero esto es un ejemplo

import { useReducer } from "react";

//Estado
interface LoginState {
    email: string;
    password: string;
    loading: boolean;
    error: string | null;
}

//Acciones
type LoginAction =
    | { type: "SET_EMAIL"; payload: string }
    | { type: "SET_PASSWORD"; payload: string }
    | { type: "LOGIN_START" }
    | { type: "LOGIN_SUCCESS" }
    | { type: "LOGIN_ERROR", payload: string };

//Reducer
const loginReducer = (
    state: LoginState,
    action: LoginAction
): LoginState => {
    switch (action.type) {
        case "SET_EMAIL":
            return {...state, email: action.payload };
        
        case "SET_PASSWORD":
            return {...state, password: action.payload };

        case "LOGIN_START":
            return {...state, loading: true, error: null };

        case "LOGIN_SUCCESS":
            return {...state, loading: false };

        case "LOGIN_ERROR":
            return {...state, loading: false, error: action.payload };

        default:
            return state;
    }
};

//Componente

const initialLoginState: LoginState = {
    email: "",
    password: "",
    loading: false,
    error: null
};

const LoginForm = () => {
    const [state, dispatch] = useReducer(loginReducer, initialLoginState);

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_EMAIL", payload: e.target.value });
    }

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_PASSWORD", payload: e.target.value });
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START"});
        
        try {
            // Simulación de login
            await new Promise(resolve => setTimeout(resolve, 1000));
            dispatch({ type: "LOGIN_SUCCESS" });
        } catch (err) {
            dispatch({ type: "LOGIN_ERROR", payload: "Error al iniciar sesión: " + (err as Error).message });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={state.email}
                onChange={handleEmailChange}
            />
            <input
                type="password"
                value={state.password}
                onChange={handlePasswordChange}
            />
            <button type="submit" disabled={state.loading}>
                {state.loading ? "Cargando..." : "Entrar"}
            </button>
            {state.error && <p>{state.error}</p>}
        </form>
    );
};

export default LoginForm;