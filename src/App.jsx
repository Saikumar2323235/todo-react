import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleSubmit(e) {
    e.preventDefault();

    if (task.trim() === "") return;

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: task } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: task,
          completed: false,
        },
      ]);
    }

    setTask("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function completeTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  function editTodo(todo) {
    setTask(todo.text);
    setEditId(todo.id);
  }

  return (
    <div className="app">
      <div className="todo-card">
        <h1>Todo Application</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button type="submit">{editId ? "Update" : "Add"}</button>
        </form>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty">No tasks available</p>
          ) : (
            todos.map((todo) => (
              <div className="todo-item" key={todo.id}>
                <span
                  onClick={() => completeTodo(todo.id)}
                  className={todo.completed ? "done" : ""}
                >
                  {todo.text}
                </span>

                <div>
                  <button className="edit" onClick={() => editTodo(todo)}>
                    Edit
                  </button>
                  <button className="delete" onClick={() => deleteTodo(todo.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;