import { useNavigate } from "react-router-dom";
import { SignForm } from "../components/SignForm";

const SignupScreen = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/");
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "4px" }}>
                Crea tu cuenta
            </h2>
            <p style={{ fontSize: "13px", color: "#9ca3af", marginBottom: "8px" }}>
                Regístrate para empezar a gestionar tus tareas.
            </p>
            <SignForm />
            <button
                type="button"
                onClick={handleLogin}
                style={{
                    marginTop: "8px",
                    width: "100%",
                    padding: "10px 0",
                    borderRadius: "999px",
                    border: "1px solid rgba(148,163,184,0.6)",
                    color: "#e5e7eb",
                    fontSize: "14px",
                    cursor: "pointer",
                }}
            >
                ¿Ya tienes cuenta? Inicia sesión
            </button>
        </div>
    );
};

export default SignupScreen;