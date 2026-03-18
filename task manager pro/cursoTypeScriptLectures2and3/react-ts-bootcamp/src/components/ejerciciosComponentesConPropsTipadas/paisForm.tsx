import { useState } from "react";

interface PaisForm {
    pais: string;
}

const FormularioPais = () => {
    const [form, setForm] = useState<PaisForm>({
        pais: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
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
        <div>
            <form onSubmit={handleSubmit}>
                <select name="pais" onChange={handleChange}>
                    <option value="" selected>Selecciona un país</option>
                    <option value="Jamaica">Jamaica</option>
                    <option value="México">México</option>
                    <option value="Colombia">Colombia</option>
                </select>

                <button type="submit">Enviar</button>
            </form>

            {form.pais !== "" ? <p>{form.pais} es un país hermoso.</p> : <p style={{ color: "red" }}>Por favor, selecciona un país.</p>}
        </div>
        
    )
}

export default FormularioPais;