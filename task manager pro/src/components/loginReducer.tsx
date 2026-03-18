import type { LoginAction, LoginStatus } from "../types/auth"


const LoginInitialState: LoginStatus = {
    username: "",
    password: "",
    user: null,
    loading: true,
    error: null
}

export const loginReducer = (
    state: LoginStatus,
    action: LoginAction,
): LoginStatus => {
    switch(action.type) {
        case "SET_USER":
            return { ...state, username: action.payload };
        case "SET_PASS":
            return { ...state, password: action.payload };
        case "LOGIN_START":
            return { ...state, loading: true };
        case "LOGIN_SUCCESS":
            return { ...state, loading: false, user: action.payload };
        case "LOGIN_ERROR":
            return { ...state, loading: false, error: action.payload };
        case "LOGOUT":
            return { ...LoginInitialState };
        default:
            return state;
    }
}