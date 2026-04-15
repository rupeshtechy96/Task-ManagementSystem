import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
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

          <h1 className="auth-hero-title">Manage tasks with clarity and confidence.</h1>

          <p className="auth-hero-text">
            A modern task management system with authentication, protected access,
            and clean dashboard experience for creating, updating, and tracking work.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature">
              <div className="auth-feature-icon">✓</div>
              <div>
                <strong>Secure login</strong>
                <span>JWT-based authentication with protected dashboard access.</span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">✓</div>
              <div>
                <strong>Task organization</strong>
                <span>Create, update, track, and remove tasks in one place.</span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">✓</div>
              <div>
                <strong>Clean workflow</strong>
                <span>Simple interface designed for productivity and clarity.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <form onSubmit={handleSubmit} className="auth-card">
            <h1 className="auth-title">Login</h1>
            <p className="auth-subtitle">
              Welcome back. Enter your credentials to access your dashboard.
            </p>

            {error && <p className="error-text">{error}</p>}

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-btn">
              Login
            </button>

            <p className="small-text">
              Don&apos;t have an account? <Link to="/register">Create one</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;