import type { User } from "./auth";

export type LoginAction = 
    | { type: "SET_USERNAME"; payload: string }
    | { type: "SET_PASSWORD"; payload: string }
    | { type: "LOGIN_START" }
    | { type: "LOGIN_SUCCESS"; payload: User | null }
    | { type: "LOGIN_ERROR"; payload: string };