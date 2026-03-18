import type { Task } from "../types/tasks";

const TASKS_KEY = "tasks";

export const getTasks = (): Task[] =>
    JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");

export const saveTasks = (tasks: Task[]) =>
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));

export const addTask = (task: Task) => {
    const tasks = getTasks();
    tasks.push(task);
    saveTasks(tasks);
};

export const updateTask = (task: Task) => {
    const tasks = getTasks();
    const index = tasks.findIndex((t) => t.id === task.id);
    tasks[index] = task;
    saveTasks(tasks);
};

export const deleteTask = (id: number) => {
    const tasks = getTasks().filter((t) => t.id !== id);
    saveTasks(tasks);
};

export const getTaskbyId = (id: number): Task | null => {
    return getTasks().find((t) => t.id === id) || null;
};