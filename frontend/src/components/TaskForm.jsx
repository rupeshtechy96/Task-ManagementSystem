import { useEffect, useState } from "react";

const TaskForm = ({ onSubmit, editingTask, cancelEdit }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "pending",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        status: "pending",
      });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);

    if (!editingTask) {
      setFormData({
        title: "",
        description: "",
        status: "pending",
      });
    }
  };

  return (
    <div className="card">
      <h3>{editingTask ? "Update Task" : "Create New Task"}</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <textarea
            name="description"
            placeholder="Enter task description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
          />
        </div>

        <div className="form-group">
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            {editingTask ? "Update Task" : "Create Task"}
          </button>

          {editingTask && (
            <button type="button" onClick={cancelEdit} className="secondary-btn">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;