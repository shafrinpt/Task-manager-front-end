import { useEffect, useState } from "react";
import api from "../api/axios";
import TaskCard from "../components/TaskCard";
import Modal from "../components/Modal";
import { toast } from "react-toastify";
import "../styles/dashboard.css";

const Dashboard = () => {
  // 🔹 Task list
  const [tasks, setTasks] = useState([]);

  // 🔹 Filters & pagination
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const limit = 6;

  // 🔹 Create task modal
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [taskStatus, setTaskStatus] = useState("pending");

  // 🔄 Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks", {
        params: {
          search,
          status,
          page,
          limit,
        },
      });

      // backend returns array
      setTasks(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load tasks");
      setTasks([]);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search, status, page]);

  // ➕ Create task
  const createTask = async () => {
    if (!title.trim()) {
      toast.error("Task title is required");
      return;
    }

    try {
      await api.post("/tasks", {
        title,
        status: taskStatus,
      });

      toast.success("Task created successfully");
      setTitle("");
      setTaskStatus("pending");
      setOpen(false);
      fetchTasks();
    } catch (error) {
      toast.error("Failed to create task");
    }
  };

  return (
    <div className="app-bg">
      <div className="dashboard">
        {/* ===== Header ===== */}
        <div className="dashboard-header">
          <h2>Task Manager Pro</h2>
          <button className="add-btn" onClick={() => setOpen(true)}>
            + New Task
          </button>
        </div>

        {/* ===== Toolbar ===== */}
        <div className="toolbar">
          <input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* ===== Task List ===== */}
        {tasks.length === 0 && (
          <p className="empty-text">No tasks found</p>
        )}

        <div className="task-grid">
          {Array.isArray(tasks) &&
            tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onRefresh={fetchTasks}
              />
            ))}
        </div>

        {/* ===== Pagination ===== */}
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            ← Prev
          </button>

          <span>Page {page}</span>

          <button
            disabled={tasks.length < limit}
            onClick={() => setPage(page + 1)}
          >
            Next →
          </button>
        </div>

        {/* ===== Create Task Modal ===== */}
     {/* ===== Create Task Modal ===== */}
<Modal open={open} onClose={() => setOpen(false)}>
  <div className="add-task-modal">
    <h3 className="modal-title">➕ Add New Task</h3>

    <label>Task Title</label>
    <input
      placeholder="e.g. Finish machine test"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <label>Status</label>
    <select
      value={taskStatus}
      onChange={(e) => setTaskStatus(e.target.value)}
    >
      <option value="pending">Pending</option>
      <option value="completed">Completed</option>
    </select>

    <button className="primary-btn full-btn" onClick={createTask}>
      Create Task
    </button>
  </div>
</Modal>

      </div>
    </div>
  );
};

export default Dashboard;
