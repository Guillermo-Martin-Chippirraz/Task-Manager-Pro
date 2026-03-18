import type { SignAction, SignStatus } from "../types/auth";

export const signInitialState: SignStatus = {
    username: "",
    email: "",
    password: "",
    user: null,
    loading: false,
    error: null,
};

export const SignReducer = (
    state: SignStatus,
    action: SignAction
): SignStatus => {
    switch (action.type) {
        case "SET_USER":
            return { ...state, username: action.payload };
        case "SET_EMAIL":
            return { ...state, email: action.payload };
        case "SET_PASS":
            return { ...state, password: action.payload };
        case "SIGN_START":
            return { ...state, loading: true, error: null };
        case "SIGN_SUCCESS":
            return { ...state, loading: false, user: action.payload, error: null };
        case "SIGN_ERROR":
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};