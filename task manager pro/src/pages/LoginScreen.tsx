import { useNavigate } from "react-router-dom"
import { LoginForm } from "../components/loginForm";

export const LoginScreen = () => {
    const navigate = useNavigate();

    const handleSignUp = () => {
        navigate("/signup");
    }

    return (
        <div style={{display: "flex", flexDirection: "column", gap: "30px"}}>
            <h2>Log In</h2>
            <section>
                <LoginForm />
                <button onClick={handleSignUp}>Registrarse</button>
            </section>
        </div>
    )
}