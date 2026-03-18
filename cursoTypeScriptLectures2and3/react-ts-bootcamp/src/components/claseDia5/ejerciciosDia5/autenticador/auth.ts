export interface User {
    id: number;
    username: string;
    email: string;
}

export interface AuthContextValue {
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
}