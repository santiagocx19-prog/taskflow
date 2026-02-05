import api from "../services/api";

export default function TaskCard({ task, reload }) {
  const toggleTask = async () => {
    await api.put(`/tasks/${task._id}`);
    reload();
  };

  const deleteTask = async () => {
    await api.delete(`/tasks/${task._id}`);
    reload();
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "10px"
      }}
    >
      <span
        onClick={toggleTask}
        style={{
          cursor: "pointer",
          textDecoration: task.completed ? "line-through" : "none"
        }}
      >
        {task.title}
      </span>

      <button onClick={deleteTask}>❌</button>
    </div>
  );
}
