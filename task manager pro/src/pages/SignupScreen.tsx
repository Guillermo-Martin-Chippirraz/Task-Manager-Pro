import { useNavigate } from "react-router-dom"
import { SignForm } from "../components/signForm";

export const SignupScreen = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/");
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
            <h2>Registrarse</h2>
            <section>
                <SignForm />

                <button onClick={handleLogin}>Loguearse</button>
            </section>
        </div>
    )
}