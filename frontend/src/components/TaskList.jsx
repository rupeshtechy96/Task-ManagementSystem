const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <h3 style={{ marginBottom: "8px" }}>No tasks yet</h3>
        <p>Create your first task from the form section.</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <div key={task._id} className="task-card">
          <h3>{task.title}</h3>
          <p>{task.description || "No description added."}</p>

          <span className={`badge ${task.status}`}>{task.status}</span>

          <p style={{ marginTop: "12px", fontSize: "14px", color: "#6b7280" }}>
            Created by: {task.createdBy?.name || "Unknown"}
          </p>

          <div className="task-actions">
            <button className="task-edit-btn" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button className="task-delete-btn" onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;