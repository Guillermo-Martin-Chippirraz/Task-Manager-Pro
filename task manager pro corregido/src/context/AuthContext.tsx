import { createContext, useContext, useReducer } from "react";
import { type LoginStatus, type LoginAction } from "../types/auth";
const initialState: LoginStatus = {
    username: "",
    password: "",
    user: null,
    loading: false,
    error: null,
};

const AuthContext = createContext<{
    state: LoginStatus;
    dispatch: React.Dispatch<LoginAction>;
}>({ state: initialState, dispatch: () => {} });

const reducer = (state: LoginStatus, action: LoginAction): LoginStatus => {
    switch (action.type) {
        case "SET_USER":
            return { ...state, username: action.payload };
        case "SET_PASS":
            return { ...state, password: action.payload };
        case "LOGIN_START":
            return { ...state, loading: true, error: null };
        case "LOGIN_SUCCESS":
            return { ...state, loading: false, user: action.payload };
        case "LOGIN_ERROR":
            return { ...state, loading: false, error: action.payload };
        case "LOGOUT":
            return initialState;
        default:
            return state;
    }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);