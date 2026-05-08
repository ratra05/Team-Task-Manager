import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      
      login(data.token, data.user);
      navigate("/");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: "100vh", padding: "24px" }}>
      <div className="glass-panel p-6 animate-fade-in" style={{ width: "100%", maxWidth: "400px" }}>
        <div className="text-center mb-4">
          <h2 className="text-gradient" style={{ fontSize: "2rem" }}>Welcome Back</h2>
          <p className="text-secondary mt-4">Log in to manage your tasks</p>
        </div>
        
        {error && <div style={{ color: "var(--danger)", marginBottom: "16px", fontSize: "0.875rem", textAlign: "center" }}>{error}</div>}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="name@company.com" />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary mt-4">
            <LogIn size={18} /> Sign In
          </button>
        </form>
        
        <div className="text-center mt-6" style={{ fontSize: "0.875rem" }}>
          <span className="text-secondary">Don't have an account? </span>
          <Link to="/register" style={{ color: "var(--accent-primary)", textDecoration: "none" }}>Sign up</Link>
        </div>
      </div>
    </div>
  );
};
