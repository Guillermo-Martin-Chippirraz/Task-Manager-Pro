import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MainLayout = () => {
    const { state, dispatch } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        navigate("/");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "radial-gradient(circle at top, #1f2937, #020617)",
                color: "#e5e7eb",
                display: "flex",
                flexDirection: "column",
                fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI'",
            }}
        >
            <header 
                style={{
                    padding: "16px 24px",
                    borderBottom: "1px sold rgba(148,163,184,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backdropFilter: "blur(10px)",
                    backgroundColor: "rgba(15,23,42,0.7)",
                }}
            >
                <div>
                    <h1 style={{ fontSize: "20px", fontWeight: 600 }}>
                        Task Manager Pro
                    </h1>
                    <p style={{ fontSize: "12px", color: "#9ca3af" }}>
                        Bienvenido/a, {state.user?.name}
                    </p>
                </div>
                <button
                    onClick={handleLogout}
                    style={{
                        padding: "8px 14px",
                        borderRadius: "999px",
                        border: "1px solid rgba(148,163,184,0.6)",
                        background: "transparent",
                        color: "#e5eteb",
                        fontSize: "13px",
                        cursor: "pointer",
                    }}
                >
                    Cerrar sesión
                </button>
            </header>

            <main
                style={{
                    flex: 1,
                    padding: "24px",
                    maxWidth: "960px",
                    width: "100%",
                    margin: "0 auto",
                }}
            >
                <Outlet />
            </main>

            <footer
                style={{
                    padding: "10px 0",
                    textAlign: "center",
                    fontSize: "12px",
                    color: "#9ca3af",
                }}
            >
                All rights reserved. &copy; 2026
            </footer>
        </div>
    )
}

export default MainLayout;