import { useState } from "react";

interface RegistroForm {
    nombre: string;
    email: string;
    aceptaTerminos: boolean;
}

const Registro = () => {
    const [form, setForm] = useState<RegistroForm>({
        nombre: "",
        email: "",
        aceptaTerminos: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
        });
    };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Formulario enviado:", form);
    };

    return (
        <form onSubmit = {handleSubmit}>
            <input type="text" name="nombre" placeholder = "Nombre" onChange={handleChange}/>
            <input type="email" name="email" placeholder = "Email" onChange = {handleChange}/>
            <label>
                <input type="checkbox" name="aceptaCondiciones" onChange={handleChange}/>
                He leído y acepto los términos y condiciones.
            </label>
        </form>
    );
}

export default Registro;