import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Clock, CheckCircle2, ListTodo } from "lucide-react";

export const Dashboard = () => {
  const { user, token } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/tasks", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setTasks(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [token]);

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
        setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const todoTasks = tasks.filter(t => t.status === "TODO");
  const inProgressTasks = tasks.filter(t => t.status === "IN_PROGRESS");
  const doneTasks = tasks.filter(t => t.status === "DONE");

  if (loading) return <div className="container mt-8 text-center text-secondary">Loading dashboard...</div>;

  return (
    <div className="container animate-fade-in mt-8">
      <div className="mb-8">
        <h1 className="text-gradient text-3xl">Dashboard</h1>
        <p className="text-secondary mt-2">Welcome back, {user?.name}. Here's an overview of your tasks.</p>
      </div>

      <div className="flex gap-6 mb-8" style={{ flexWrap: "wrap" }}>
        <div className="glass-panel p-6 flex-1 min-w-[250px]">
          <div className="flex items-center gap-4 mb-2 text-secondary">
            <ListTodo size={24} className="text-warning" />
            <h3 className="text-lg">To Do</h3>
          </div>
          <p className="text-4xl font-bold">{todoTasks.length}</p>
        </div>
        <div className="glass-panel p-6 flex-1 min-w-[250px]">
          <div className="flex items-center gap-4 mb-2 text-secondary">
            <Clock size={24} className="text-accent-primary" />
            <h3 className="text-lg">In Progress</h3>
          </div>
          <p className="text-4xl font-bold">{inProgressTasks.length}</p>
        </div>
        <div className="glass-panel p-6 flex-1 min-w-[250px]">
          <div className="flex items-center gap-4 mb-2 text-secondary">
            <CheckCircle2 size={24} className="text-success" />
            <h3 className="text-lg">Completed</h3>
          </div>
          <p className="text-4xl font-bold">{doneTasks.length}</p>
        </div>
      </div>

      <div className="glass-panel p-6">
        <h2 className="mb-6 text-xl">Your Recent Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-secondary text-center py-8">No tasks found. Take a break!</p>
        ) : (
          <div className="flex flex-col gap-4">
            {tasks.map(task => (
              <div key={task.id} className="flex justify-between items-center p-4 rounded-lg" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-color)" }}>
                <div>
                  <h4 className="font-semibold">{task.title}</h4>
                  <div className="flex gap-4 mt-2 text-sm text-secondary">
                    <span>Project: {task.project.name}</span>
                    {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`badge badge-${task.status.toLowerCase()}`}>{task.status.replace("_", " ")}</span>
                  <select 
                    value={task.status} 
                    onChange={e => updateTaskStatus(task.id, e.target.value)}
                    style={{ width: "auto", padding: "6px 12px" }}
                  >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DONE">Done</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
