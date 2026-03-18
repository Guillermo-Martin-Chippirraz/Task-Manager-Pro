import { useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";

const LoginScreen = () => {
    const navigate = useNavigate();

    const handleSignUp = () => {
        navigate("/signup");
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "18px"}}>
            <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "4px" }}>
                Iniciar Sesión
            </h2>
            <p style={{ fontSize: "13px", color: "#9ca3af", marginBottom: "8px" }}>
                Accede a tus tareas y continúa donde lo dejaste.
            </p>
            <LoginForm />
            <button 
                type="button"
                onClick={handleSignUp}
                style={{
                    marginTop: "8px",
                    width: "100%",
                    padding: "10px 0",
                    borderRadius: "999px",
                    border: "1px solid rgba(148,163,184,0.6)",
                    background: "transparent",
                    color: "#e5e7eb",
                    fontSize: "14px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                }}
            >
                ¿No tienes cuenta? Regístrate
            </button>
        </div>
    );
};

export default LoginScreen;