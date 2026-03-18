import { createContext, useContext, useState } from "react";

const LoadingContext = createContext({
    loading: false,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setLoading: (_: boolean) => {},
});

export const LoadingProvider = ({ children }: { children: React.ReactNode }) => {
    const [loading, setLoading] = useState(false);

    return (
        <LoadingContext.Provider value={{ loading, setLoading }}>
            {children}
            {loading && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        background: "rgba(0,0,0,0.6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: "20px",
                        zIndex: 9999,
                    }}
                >
                    Cargando...
                </div>
            )}
        </LoadingContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLoading = () => useContext(LoadingContext);