import api from "../api/axios";
import { toast } from "react-toastify";

const TaskCard = ({ task, onRefresh }) => {
  const toggleStatus = async () => {
    try {
      await api.put(`/tasks/${task._id}`, {
        status: task.status === "pending" ? "completed" : "pending",
      });
      toast.success("Task updated");
      onRefresh();
    } catch {
      toast.error("Failed to update task");
    }
  };

  const deleteTask = async () => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await api.delete(`/tasks/${task._id}`);
      toast.success("Task deleted");
      onRefresh();
    } catch {
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="task-card">
      <div className="task-top">
        <h4>{task.title}</h4>
        <span className={`badge ${task.status}`}>
          {task.status}
        </span>
      </div>

      <div className="task-actions">
        <button onClick={toggleStatus}>
          {task.status === "pending" ? "Mark Done" : "Undo"}
        </button>
        <button className="danger" onClick={deleteTask}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
