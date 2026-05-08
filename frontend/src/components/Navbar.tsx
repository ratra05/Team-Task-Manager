import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, LayoutDashboard, FolderKanban } from "lucide-react";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="flex items-center gap-2">
        <FolderKanban className="text-accent-primary" size={28} />
        <h2 className="text-gradient" style={{ margin: 0 }}>TeamSync</h2>
      </div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/projects">Projects</Link>
        <div className="flex items-center gap-4 ml-4 pl-4" style={{ borderLeft: "1px solid var(--border-color)" }}>
          <div className="flex flex-col">
            <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>{user.name}</span>
            <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{user.role}</span>
          </div>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: "8px" }} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};
