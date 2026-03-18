import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { LoginAction } from "./LoginAction";
import type { LogInState } from "./LoginStates";
import { loginInitialState, LoginReducer } from "./LoginReducer";

interface AuthContextValue {
    state: LogInState;
    dispatch: React.Dispatch<LoginAction>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [state, dispatch] = useReducer(LoginReducer, loginInitialState);

    const value: AuthContextValue = { state, dispatch };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe usarse dentro de AuthProvider");
    }
    return context;
}