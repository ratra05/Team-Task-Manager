import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PlusCircle, User as UserIcon } from "lucide-react";

export const ProjectDetails = () => {
  const { id } = useParams();
  const { user, token } = useAuth();
  const [project, setProject] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New task form state
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedToId, setAssignedToId] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    fetchProject();
    if (user?.role === "ADMIN") {
      fetchUsers();
    }
  }, [id, token]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setProject(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          description,
          projectId: id,
          assignedToId: assignedToId || null,
          dueDate: dueDate || null
        })
      });
      if (res.ok) {
        setShowTaskForm(false);
        setTitle("");
        setDescription("");
        setAssignedToId("");
        setDueDate("");
        fetchProject();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchProject();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="container mt-8 text-center text-secondary">Loading project details...</div>;
  if (!project) return <div className="container mt-8 text-center text-secondary">Project not found.</div>;

  return (
    <div className="container animate-fade-in mt-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-gradient text-3xl">{project.name}</h1>
          <p className="text-secondary mt-2">{project.description}</p>
        </div>
        {user?.role === "ADMIN" && (
          <button className="btn btn-primary" onClick={() => setShowTaskForm(!showTaskForm)}>
            <PlusCircle size={18} /> Add Task
          </button>
        )}
      </div>

      {showTaskForm && (
        <div className="glass-panel p-6 mb-8 animate-fade-in">
          <h3 className="mb-4 text-xl">Create New Task</h3>
          <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
            <div>
              <label>Task Title</label>
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div>
              <label>Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={2}></textarea>
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label>Assign To</label>
                <select value={assignedToId} onChange={e => setAssignedToId(e.target.value)}>
                  <option value="">Unassigned</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label>Due Date</label>
                <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
              </div>
            </div>
            <div className="flex gap-4 mt-2">
              <button type="submit" className="btn btn-primary">Create Task</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowTaskForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <h2 className="mb-4 text-xl font-semibold">Tasks ({project.tasks?.length || 0})</h2>
      <div className="flex flex-col gap-4">
        {project.tasks?.length === 0 ? (
          <p className="text-secondary p-8 text-center glass-panel">No tasks created yet.</p>
        ) : (
          project.tasks?.map((task: any) => (
            <div key={task.id} className="glass-panel p-6 flex justify-between items-center">
              <div>
                <h4 className="font-semibold text-lg">{task.title}</h4>
                <p className="text-secondary text-sm mt-1">{task.description}</p>
                <div className="flex items-center gap-4 mt-3 text-sm text-secondary">
                  <div className="flex items-center gap-1">
                    <UserIcon size={14} />
                    <span>{task.assignedTo ? task.assignedTo.name : "Unassigned"}</span>
                  </div>
                  {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`badge badge-${task.status.toLowerCase()}`}>{task.status.replace("_", " ")}</span>
                
                {(user?.role === "ADMIN" || task.assignedToId === user?.id) && (
                  <select 
                    value={task.status} 
                    onChange={e => updateTaskStatus(task.id, e.target.value)}
                    style={{ width: "auto", padding: "6px 12px" }}
                  >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DONE">Done</option>
                  </select>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
