import React, { useState } from "react";
import { useNavigate } from "react-router-dom"

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const loginCorrecto = email === "test@test.com" && password === "1234";

        if (loginCorrecto) {
            navigate("/");
        } else {
            alert("Credenciales incorrectas");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input value={email} onChange={e => setEmail(e.target.value)} />
            <input value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit">Entrar</button>
        </form>
    );
};

export default LoginPage;