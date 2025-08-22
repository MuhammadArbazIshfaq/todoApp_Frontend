// src/apis/todos.ts
import api from "./axiosInstance"; // <-- your axios instance
import type { Todo, TodoUpdate } from "../types/todo";

export const getTodosApi = async () => {
  const res = await api.get("/todos");
  return res.data;
};

export const addTodoApi = async (
  title: string,
  description: string,
  completed: boolean
): Promise<Todo> => {
  const res = await api.post("/todos", { title, description, completed });
  return res.data;
};

export const updateTodoApi = async (
  id: number,
  updates: TodoUpdate
): Promise<Todo> => {
  const res = await api.put(`/todos/${id}`, updates);
  return res.data;
};

export const deleteTodoApi = async (id: number): Promise<void> => {
  await api.delete(`/todos/${id}`);
};
