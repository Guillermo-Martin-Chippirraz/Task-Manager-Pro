import { useState } from "react";

interface LoginProps {
    email: string;
    password: string;
}

const FormularioLogin = () => {
    const [form, setForm] = useState<LoginProps>({
        email: "",
        password: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Formulario enviado: ", form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="email" onChange={handleChange} />
            <input type="password" name="password" onChange={handleChange} />
            <button type="submit">Enviar</button>
        </form>
    );
}

export default FormularioLogin;

/*
Puntuación: 9/10
Observación: El input de email debería tener type="email" para semántica, pero no afecta
funcionalidad, así que no baja nota.
*/