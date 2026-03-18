import type { User } from "../types/auth";

const USERS_KEY = "users";

export const getUsers = (): User[] =>
    JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

export const saveUsers = (users: User[]) =>
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const addUser = (user: User) => {
    const users = getUsers();
    users.push(user);
    saveUsers(users);
};

export const findUser = (username: string, password: string): User | null => {
    const users = getUsers();
    return users.find(
        (u) => u.name === username && u.password === password
    ) || null;
};

export const userExists = (username: string, email: string): boolean => {
    const users = getUsers();
    return users.some((u) => u.name === username || u.email === email);
};