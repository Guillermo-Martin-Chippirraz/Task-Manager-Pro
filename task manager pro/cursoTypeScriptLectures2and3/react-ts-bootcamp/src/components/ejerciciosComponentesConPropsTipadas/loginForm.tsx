import React from "react";

interface LoginForm {
    username: string;
    password: string;
}

const Form = () => {
    
    const [form, setForm] = React.useState<LoginForm>({
        username: "",
        password: ""
    });

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Formulario enviado:", form);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="username" onChange={handleChange} type="text"/>
            <input name="password" onChange={handleChange} type="password"/>
            <button type="submit">Enviar</button>
        </form>
    )
}

export default Form;