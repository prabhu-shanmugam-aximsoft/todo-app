
import { useState, useEffect, useCallback, useMemo } from "react";
import "./App.css";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

const initialTodos = [
  { id: 1, text: "Learn React fundamentals", completed: true },
  { id: 2, text: "Build a Todo application", completed: false },
  { id: 3, text: "Understand useState and useEffect", completed: false },
];

function App() {


  // Load initial data from LocalStorage
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos
      ? JSON.parse(savedTodos)
      : initialTodos;
  });

  const [filter, setFilter] = useState("all");

  // Save whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // CREATE
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  // DELETE
  const deleteTodo = useCallback((id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  }, []);


  const toggleTodo = useCallback((id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }, []);

  // UPDATE - Edit Todo
  const editTodo = useCallback((id, updatedText) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, text: updatedText }
          : todo
      )
    );
  }, []);

  // FILTER
  const filteredTodos = useMemo(() => {
    console.log("Filtering todos...");

    return todos.filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;

      return true;
    });
  }, [todos, filter]);

  const pendingCount = useMemo(() => {
    console.log("Calculating pending count...");

    return todos.filter(
      (todo) => !todo.completed
    ).length;
  }, [todos]);

  const result = useMemo(() => {
    console.log("Calculating...");
    return todos.length * 2;
  }, [todos]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>My Todo App</h1>
        <p>Organize your day, one task at a time.</p>
      </header>

      <main className="todo-container">
        <TodoForm onAddTodo={addTodo} />

        <div className="todo-toolbar">
          <TodoFilter
            filter={filter}
            onFilterChange={setFilter}
          />

          <span className="todo-count">
            {pendingCount} tasks left
          </span>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
        />

        <footer className="todo-footer">
          <span>Keep going! You're doing great.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
