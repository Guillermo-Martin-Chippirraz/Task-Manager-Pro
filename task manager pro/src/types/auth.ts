export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}

export interface LoginStatus {
    username: string;
    password: string;
    user: User | null;
    loading: boolean;
    error: string | null;
}

export interface SignStatus {
    username: string;
    password: string;
    email: string;
    user: User | null;
    loading: boolean;
    error: string | null;
}

export type LoginAction = 
    | { type: "SET_USER"; payload: string }
    | { type: "SET_PASS"; payload: string }
    | { type: "LOGIN_START" }
    | { type: "LOGIN_SUCCESS"; payload: User | null }
    | { type: "LOGIN_ERROR"; payload: string }
    | { type: "LOGOUT" }

export type SignAction = 
    | { type: "SET_USER"; payload: string }
    | { type: "SET_EMAIL"; payload: string }
    | { type: "SET_PASS"; payload: string }
    | { type: "SIGN_START" }
    | { type: "SIGN_SUCCESS"; payload: User | null }
    | { type: "SIGN_ERROR"; payload: string }