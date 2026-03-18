import { useReducer, useState } from "react"
import { SignReducer } from "./signReducer"
import type { SignStatus, User } from "../types/auth"
import { useNavigate } from "react-router-dom";

const SignInitialStatus: SignStatus = {
    username: "",
    email: "",
    password: "",
    user: null,
    loading: true,
    error: null,
};

export const SignForm = () => {
    const [state, dispatch] = useReducer(SignReducer, SignInitialStatus);
    const [check, setCheck] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleUserNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_USER", payload: e.target.value });
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_EMAIL", payload: e.target.value });
    }

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_PASS", payload: e.target.value});
    }
    
    const handlePasswordCheckChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCheck(
            state.password === e.target.value
        );
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "SIGN_START"});

        try{
            await new Promise(resolve => setTimeout(resolve, 1000));
            if ( state.email.match('[a-zA-Z0-9]{3}@[a-zA-Z].[a-z]') || check ) {
                const storedUsers: User[] = JSON.parse(localStorage.getItem("users") || "[]");
                const newUser: User = {
                    id: storedUsers.length + 1,
                    name: state.username,
                    email: state.email,
                    password: state.password
                };
                dispatch({ type: "SIGN_SUCCESS", payload: newUser });
                localStorage.setItem(newUser.name, JSON.stringify(newUser));
                navigate("/tmp");
            } else if( !state.email.match('[a-zA-Z0-9]{3}@[a-zA-Z].[a-z]') ) {
                throw new Error("Email incorrecto");
            } else if( !check ){
                throw new Error("Confirmación de password incompleta");
            } else {
                throw new Error("Email incorrecto y confirmación de password incompleta");
            }
        } catch(err) {
            dispatch({ type: "SIGN_ERROR", payload: (err as Error).message });
        }
    };

    return(
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="name">Nombre de usuario: </label>
            <input id="name" type="text" value={state.username} onChange={handleUserNameChange} />
            <label htmlFor="email">Email: </label>
            <input id="email" type="email" value={state.email} onChange={handleEmailChange} />
            <label htmlFor="password">Contraseña: </label>
            <input id="password" type="password" value={state.password} onChange={handlePasswordChange} />
            <label htmlFor="check">Confirmar contraseña: </label> 
            <input id="check" type="password" onChange={handlePasswordCheckChange} />
            <button type="submit">Enviar</button>

            {state.error && <p style={{ color: "red" }}>Error: {state.error} </p>}
        </form>
    )
}