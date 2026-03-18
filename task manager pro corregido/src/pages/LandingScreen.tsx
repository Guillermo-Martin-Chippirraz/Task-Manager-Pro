import { Outlet } from "react-router-dom";

const LandingScreen = () => {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                background: "linear-gradient(135deg, #0f172a, #1e293b)",
                color: "#e5e7eb",
                fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI'",
            }}
        >
            <header
                style={{
                    padding: "20px 32px",
                    borderBottom: "1px solid rgba(148,163,184,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <h1 style={{ fontSize: "24px", fontWeight: 700 }}>Task Manager Pro</h1>
                <span style={{ fontSize: "14px", opacity: 0.8}}>
                    Organiza tu vida, una tarea a la vez
                </span>
            </header>

            <main
                style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "32px 16px",
                }}
            >
                <div
                    style={{
                        width: "100%",
                        maxWidth: "420px",
                        backgroundColor: "rgba(15,23,42,0.9)",
                        borderRadius: "16px",
                        padding: "24px 24px 28px",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                        border: "1px solid rgba(148,163,184,0.3)",
                    }}
                >
                    <Outlet />
                </div>
            </main>

            <footer
                style={{
                    padding: "12px 0",
                    textAlign: "center",
                    fontSize: "12px",
                    color: "#9ca3af",
                }}
            >
                All rights reserved. &copy; 2026
            </footer>
        </div>
    );
};

export default LandingScreen;