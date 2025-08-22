// src/hooks/useTodos.ts
import { useState, useEffect } from "react";
import {
  getTodosApi,
  addTodoApi,
  updateTodoApi,
  deleteTodoApi,
} from "../apis/todos";
import type { Todo, TodoUpdate } from "../types/todo";

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await getTodosApi();
      setTodos(data.todos || []); // expecting backend returns { todos: [...] }
    } catch (err: any) {
      setError("Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (
    title: string,
    description: string,
    completed: boolean
  ) => {
    const newTodo = await addTodoApi(title, description, completed);
    setTodos((prev) => [...prev, newTodo]);
  };

  const updateTodo = async (id: number, updates: TodoUpdate) => {
    const updated = await updateTodoApi(id, updates);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const deleteTodo = async (id: number) => {
    await deleteTodoApi(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return { todos, loading, error, addTodo, updateTodo, deleteTodo };
};
