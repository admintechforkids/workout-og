import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  function addTask(event) {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        completed: false,
      },
    ]);
    setText("");
  }

  function markDone(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: true } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <main className="app">
      <p className="tagline">very cool</p>
      <h1>Task counter</h1>
      <p className="subtitle">made with help.</p>

      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a backend task"
        />
        <button type="submit" className="add-btn">
          Add Task
        </button>
      </form>

      <hr className="divider" />

      <section className="task-list">
        {tasks.map((task) => (
          <article
            key={task.id}
            className={task.completed ? "task-card done" : "task-card"}
          >
            <p className="task-title">{task.title}</p>
            <div className="task-actions">
              <button
                type="button"
                className="done-btn"
                onClick={() => markDone(task.id)}
                disabled={task.completed}
              >
                Done
              </button>
              <button
                type="button"
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
