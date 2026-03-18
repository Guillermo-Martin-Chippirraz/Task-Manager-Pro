import type { LoginAction } from "./LoginAction";
import type { LogInState } from "./LoginStates";

// eslint-disable-next-line react-refresh/only-export-components
export const loginInitialState: LogInState = {
    username: "",
    password: "",
    loading: true,
    error: null,
    user: null,
};

export const LoginReducer = (
    state: LogInState,
    action: LoginAction
): LogInState => {
    switch(action.type) {
        case "SET_USERNAME":
            return { ...state, username: action.payload };

        case "SET_PASSWORD":
            return { ...state, password: action.payload };

        case "LOGIN_START":
            return { ...state, loading: true, error: null, user: null };

        case "LOGIN_SUCCESS":
            return { ...state, loading: false, user: action.payload };

        case "LOGIN_ERROR":
            return { ...state, loading: false, error: action.payload };

        default:
            return state;
    }
}