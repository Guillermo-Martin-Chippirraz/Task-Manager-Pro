import React, { useReducer, useState } from "react"
import { signInitialState, SignReducer } from "./SignReducer"
import { useNavigate } from "react-router-dom";
import { addUser, getUsers, userExists } from "../services/userService";
import type { User } from "../types/auth";
import { useLoading } from "../context/LoadingContext";

export const SignForm = () => {
    const [state, dispatch] = useReducer(SignReducer, signInitialState);
    const { setLoading } = useLoading()
    const [confirm, setConfirm] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "SIGN_START" });

        try {
            setLoading(true);
            await new Promise((r) => setTimeout(r, 400));
            setLoading(false);
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(state.email)) {
                throw new Error("Email incorrecto");
            }
            if (state.password !== confirm) {
                throw new Error("Las contraseñas no coinciden");
            }
            if (userExists(state.username, state.email)) {
                throw new Error("Usuario o email ya registrado");
            }

            const users = getUsers();
            const newUser: User = {
                id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
                name: state.username,
                email: state.email,
                password: state.password,
            };

            addUser(newUser);
            dispatch({ type: "SIGN_SUCCESS", payload: newUser });
            navigate("/");
        } catch (err) {
            dispatch({ type: "SIGN_ERROR", payload: (err as Error).message });
        }
    };

    const inputStyle: React.CSSProperties = {
        width: "100%",
        padding: "10px 12px",
        borderRadius: "999px",
        border: "1px solid rgba(148,163,184,0.8)",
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
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label htmlFor="username" style={labelStyle}>
                    Nombre de usuario
                </label>
                <input
                    id="username"
                    type="text"
                    value={state.username}
                    onChange={(e) =>
                        dispatch({ type: "SET_USER", payload: e.target.value })
                    }
                    style={inputStyle}
                    required
                />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label htmlFor="email" style={labelStyle}>
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    value={state.email}
                    onChange={(e) => 
                        dispatch({ type: "SET_EMAIL", payload: e.target.value })
                    }
                    style={inputStyle}
                    required
                />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label htmlFor="password" style={labelStyle}>
                    Contraseña
                </label>
                <input
                    id="password"
                    type="password"
                    value={state.password}
                    onChange={(e) =>
                        dispatch({ type: "SET_PASS", payload: e.target.value })
                    }
                    style={inputStyle}
                    required
                />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label htmlFor="confirm" style={labelStyle}>
                    Confirmar contraseña
                </label>
                <input
                    id="confirm"
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    style={inputStyle}
                    required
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
                    background: "linear-gradient(135deg, #22c55e, #16e34a)",
                    color: "#e5e7eb",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    opacity: state.loading ? 0.7 : 1,
                }}>
                    {state.loading ? "Creando cuenta..." : "Crear cuenta"}
            </button>
            
            
            {state.error && (
                <p style={{ color: "#f97373", fontSize: "13px", marginTop: "4px" }}>
                    {state.error}
                </p>
            )}
        </form>
    );
};