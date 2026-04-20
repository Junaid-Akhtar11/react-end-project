import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaStore, FaUser } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signupWithEmail } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("customer");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!email || !password || !name.trim()) {
      setError("Name, email, and password are required.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      await signupWithEmail({ email, password, displayName: name.trim(), role });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Signup failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form onSubmit={handleSignup} className="auth-card">
        <div className="auth-header">
          <span className="auth-logo-dot" />
          <h2>Residue</h2>
          <p className="auth-subtitle">Create your account.</p>
        </div>

        <div className="role-grid" role="radiogroup" aria-label="Select account type">
          <button
            type="button"
            className={`role-chip ${role === "vendor" ? "active" : ""}`}
            onClick={() => setRole("vendor")}
            aria-pressed={role === "vendor"}
          >
            <FaStore /> Vendor
          </button>
          <button
            type="button"
            className={`role-chip ${role === "customer" ? "active" : ""}`}
            onClick={() => setRole("customer")}
            aria-pressed={role === "customer"}
          >
            <FaUser /> Customer
          </button>
        </div>

        <input
          className="input"
          placeholder="Display name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error ? <p className="form-error">{error}</p> : null}

        <button className="btn btn-primary auth-btn" type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Continue"}
        </button>

        <p className="auth-footnote">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}