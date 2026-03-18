import type { User } from "../types/auth";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { findUser } from "../services/userService";
import { useLoading } from "../context/LoadingContext";

export const LoginForm = () => {
    const { state, dispatch } = useAuth();
    const { setLoading } = useLoading();
    const navigate = useNavigate();

    const handleUserNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_USER", payload: e.target.value });
    };

    const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_PASS", payload: e.target.value });
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START" });

        try {
            
            setLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 400));
            setLoading(false);

            const foundUser: User | null = findUser(
                state.username,
                state.password
            );

            if (!foundUser) {
                throw new Error("Usuario o contraseña incorrectos");
            }

            dispatch({ type: "LOGIN_SUCCESS", payload: foundUser });
            navigate("/app");
        } catch (err) {
            dispatch({ type: "LOGIN_ERROR", payload: (err as Error).message });
        }
    };

    const inputStyle: React.CSSProperties = {
        width: "100%",
        padding: "10px, 12px",
        borderRadius: "999px",
        border: "1px solid rgba(148,163,184,0.6)",
        backgroundColor: "rgba(15,23,42,0.8)",
        color: "#e5e7eb",
        fontSize: "14px",
        outline: "none",
    };

    const labelStyle: React.CSSProperties = {
        fontSize: "13px",
        marginBottom: "4px",
        color: "#e5e7eb",
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "8px",
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }} >
                <label htmlFor="userName" style={labelStyle}>
                    Usuario
                </label>
                <input
                    id="userName"
                    type="text"
                    placeholder="Nombre de usuario"
                    value={state.username}
                    onChange={handleUserNameChange}
                    style={inputStyle}
                />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }} >
                <label htmlFor="pass" style={labelStyle}>
                    Contraseña
                </label>
                <input
                    id="pass"
                    type="password"
                    placeholder="··········"
                    value={state.password}
                    onChange={handlePassword}
                    style={inputStyle}
                />
            </div>

            <button
                type="submit"
                disabled={state.loading}
                style={{
                    marginTop: "8px",
                    width: "100%",
                    padding: "10px 0",
                    borderRadius: "999px",
                    border: "none",
                    background:
                        "linear-gradient(135deg, #4f46e5, #6366f1, #8b5cf6)",
                    color: "#e5e7eb",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    opacity: state.loading ? 0.7 : 1,
                    transition: "transform 0.1s ease, box-shadow 0.1s ease",
                    boxShadow:
                        "0 10px 25px rgba(79,70,229,0.45)",
                }}
            >
                {state.loading ? "Entrando..." : "Entrar"}
            </button>

            {state.error && (
                <p style={{color: "#f97373", fontSize: "13px", marginTop: "4px" }}>
                    {state.error}
                </p>
            )}
        </form>
    );
};