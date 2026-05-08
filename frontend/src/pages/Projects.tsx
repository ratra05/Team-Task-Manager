import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { FolderPlus, Folder } from "lucide-react";

export const Projects = () => {
  const { user, token } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // For Admin creating new project
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchProjects();
  }, [token]);

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/projects", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, description })
      });
      if (res.ok) {
        setShowCreate(false);
        setName("");
        setDescription("");
        fetchProjects();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="container mt-8 text-center text-secondary">Loading projects...</div>;

  return (
    <div className="container animate-fade-in mt-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-gradient text-3xl">Projects</h1>
          <p className="text-secondary mt-2">Manage all team projects</p>
        </div>
        {user?.role === "ADMIN" && (
          <button className="btn btn-primary" onClick={() => setShowCreate(!showCreate)}>
            <FolderPlus size={18} /> New Project
          </button>
        )}
      </div>

      {showCreate && (
        <div className="glass-panel p-6 mb-8 animate-fade-in">
          <h3 className="mb-4 text-xl">Create New Project</h3>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <div>
              <label>Project Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div>
              <label>Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3}></textarea>
            </div>
            <div className="flex gap-4 mt-2">
              <button type="submit" className="btn btn-primary">Create</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {projects.length === 0 ? (
          <p className="text-secondary text-center py-8">No projects found.</p>
        ) : (
          projects.map(project => (
            <Link key={project.id} to={`/projects/${project.id}`} style={{ textDecoration: 'none' }}>
              <div className="glass-panel p-6 flex justify-between items-center" style={{ transition: 'transform 0.2s', cursor: 'pointer' }}>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)' }}>
                    <Folder size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary">{project.name}</h3>
                    <p className="text-secondary text-sm mt-1">{project.description || "No description provided."}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="badge badge-todo">{project.tasks?.length || 0} Tasks</span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};
