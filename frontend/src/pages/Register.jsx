import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await register(formData);
      setSuccess(response.message || "Registration successful");
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-layout">
        <div className="auth-left">
          <div className="auth-brand">
            <div className="auth-brand-badge">✓</div>
            <span>Task Manager</span>
          </div>

          <h1 className="auth-hero-title">Create your workspace and stay organized.</h1>

          <p className="auth-hero-text">
            Register to access a secure task dashboard where you can manage daily work,
            maintain progress, and keep your tasks structured.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature">
              <div className="auth-feature-icon">✓</div>
              <div>
                <strong>Protected access</strong>
                <span>Only authenticated users can access the dashboard and task APIs.</span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">✓</div>
              <div>
                <strong>Fast task control</strong>
                <span>Add, edit, delete, and monitor work items with ease.</span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">✓</div>
              <div>
                <strong>Simple and scalable</strong>
                <span>Built with a clean frontend and secure backend architecture.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <form onSubmit={handleSubmit} className="auth-card">
            <h1 className="auth-title">Register</h1>
            <p className="auth-subtitle">
              Create your account and start managing tasks efficiently.
            </p>

            {error && <p className="error-text">{error}</p>}
            {success && <p className="success-text">{success}</p>}

            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button type="submit" className="primary-btn">
              Create Account
            </button>

            <p className="small-text">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;