import type { User } from "./auth";

export interface Task {
    id: number,
    user: User,
    title: string,
    content: string,
    isComplete: boolean,
};