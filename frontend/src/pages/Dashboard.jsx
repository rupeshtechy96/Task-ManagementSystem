import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateOrUpdate = async (formData) => {
    setMessage("");
    setError("");

    try {
      if (editingTask) {
        const response = await api.put(`/tasks/${editingTask._id}`, formData);
        setMessage(response.data.message || "Task updated successfully");
        setEditingTask(null);
      } else {
        const response = await api.post("/tasks", formData);
        setMessage(response.data.message || "Task created successfully");
      }

      fetchTasks();
    } catch (err) {
      setError(err?.response?.data?.message || "Task operation failed");
    }
  };

  const handleDelete = async (taskId) => {
    setMessage("");
    setError("");

    try {
      const response = await api.delete(`/tasks/${taskId}`);
      setMessage(response.data.message || "Task deleted successfully");
      fetchTasks();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete task");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="dashboard-hero">
          <div>
            <h1>Task Dashboard</h1>
            <p>
              Manage your work efficiently, create tasks, track progress, and stay organized.
            </p>
          </div>

          <div className="card" style={{ minWidth: "300px", padding: "22px" }}>
            <p style={{ marginBottom: "6px", color: "#6b7280" }}>Logged in as</p>
            <h3 style={{ marginBottom: "4px", fontSize: "20px" }}>{user?.name}</h3>
            <p style={{ color: "#6b7280" }}>{user?.email}</p>
          </div>
        </div>

        {message && <p className="success-text">{message}</p>}
        {error && <p className="error-text">{error}</p>}

        <div className="dashboard-layout">
          <TaskForm
            onSubmit={handleCreateOrUpdate}
            editingTask={editingTask}
            cancelEdit={cancelEdit}
          />

          <div>
            <div style={{ marginBottom: "18px" }}>
              <h2 style={{ fontSize: "34px", marginBottom: "8px" }}>Your Tasks</h2>
              <p style={{ color: "#6b7280" }}>
                Total tasks: <strong>{tasks.length}</strong>
              </p>
            </div>

            <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;