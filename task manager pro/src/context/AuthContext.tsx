import { createContext, useContext, useReducer } from "react";
import type { LoginAction, LoginStatus } from "../types/auth";
import { loginReducer } from "../components/loginReducer";


const LoginInitialState: LoginStatus = {
    username: "",
    password: "",
    user: null,
    loading: true,
    error: null
}

const AuthContext = createContext<{
    state: LoginStatus;
    dispatch: React.Dispatch<LoginAction>;
} | null>(null);

interface AuthProviderProps {
    children: React.ReactNode;
}

export const AuthProvider = ( { children }: AuthProviderProps ) => {
    const [ state, dispatch ] = useReducer(loginReducer, LoginInitialState);

    return (
        <AuthContext.Provider value={{state, dispatch}}>
            {children}
        </AuthContext.Provider>
    )
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if(!context) {
        throw new Error("useAuth debe usarse dentro de AuthContext");
    };
    return context;
}