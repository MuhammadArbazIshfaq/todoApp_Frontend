import React, { useState } from "react";
import { useTodos } from "../../hooks/useTodo";
import styles from "./todos.module.scss";
import type { NewTodo } from "../../types/todo";

const Todos = () => {
  const { todos, loading, error, addTodo, updateTodo, deleteTodo } = useTodos();
  const [newTodo, setNewTodo] = useState<NewTodo>({
    title: "",
    description: "",
    completed: false,
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.title.trim()) return;
    addTodo(newTodo.title, newTodo.description, newTodo.completed);
    setNewTodo({
      title: "",
      description: "",
      completed: false,
    });
  };

  return (
    <div className={styles.todos}>
      <h2>My Todos</h2>
      <form onSubmit={handleAdd} className={styles.addForm}>
        <input
          type="text"
          placeholder="Todo title"
          value={newTodo.title}
          onChange={(e) =>
            setNewTodo((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={newTodo.description}
          onChange={(e) =>
            setNewTodo((prev) => ({ ...prev, description: e.target.value }))
          }
        />
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={newTodo.completed}
            onChange={(e) =>
              setNewTodo((prev) => ({ ...prev, completed: e.target.checked }))
            }
          />
          Mark as completed
        </label>
        <button type="submit">Add Todo</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className={styles.error}>{error}</p>}

      <ul className={styles.todoList}>
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? styles.completed : ""}>
            <div className={styles.todoContent}>
              <h4>{todo.title}</h4>
              {todo.description && <p>{todo.description}</p>}
            </div>
            <div className={styles.actions}>
              <button
                onClick={() =>
                  updateTodo(todo.id, { completed: !todo.completed })
                }
              >
                {todo.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
