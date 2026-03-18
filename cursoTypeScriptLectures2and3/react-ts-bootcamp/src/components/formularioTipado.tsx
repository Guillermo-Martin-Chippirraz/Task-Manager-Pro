//Para construir un formulario se siguen los siguientes pasos
//1. Definir el tipo de datos del formulario

import React, { useState } from "react";

interface FormData {
    nombre: string;
    email: string;
}

function Formulario() {
    //2. Crear un estado para guardar esos datos
    const [form, setForm] = useState<FormData>({
        nombre: "",
        email: ""
    });

    //3. Crear un manejador de cambios
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    //4. Manejar el envío
    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Formulario enviado:", form);
    }

    //5. Crear el formulario
    return(
        <form onSubmit={handleSubmit}>
            <input name="nombre" onChange={handleChange} />
            <input name="email" onChange={handleChange} />
            <button type="submit">Enviar</button>
        </form>
    );
}

export default Formulario;