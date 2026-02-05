import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      window.location.href = "/";
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    if (!title) return;

    await api.post("/tasks", { title });
    setTitle("");
    loadTasks();
  };

  const toggleTask = async (id) => {
    await api.put(`/tasks/${id}`);
    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <form onSubmit={createTask}>
        <input
          placeholder="Nueva tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button>Agregar</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            <span
              onClick={() => toggleTask(task._id)}
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {task.title}
            </span>

            <button onClick={() => deleteTask(task._id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) window.location.href = "/";
  loadTasks();
}, []);
