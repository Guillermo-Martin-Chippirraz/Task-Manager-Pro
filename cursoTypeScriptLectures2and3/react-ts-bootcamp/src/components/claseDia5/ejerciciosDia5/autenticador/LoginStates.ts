import type { User } from "./auth";

export interface LogInState {
    username: string;
    password: string;
    loading: boolean;
    error: string | null;
    user: User | null;
}