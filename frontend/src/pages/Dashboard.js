import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("yet");
  const [dueDate, setDueDate] = useState("");

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/");
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;

    await axios.post(
      "http://localhost:5000/api/tasks",
      { title, status, dueDate },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setTitle("");
    setDueDate("");
    fetchTasks();
  };

  const updateTask = async (id, newStatus) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      { status: newStatus },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchTasks();
  };

  const getStatusColor = (status) => {
    if (status === "completed") return "text-green-400";
    if (status === "progress") return "text-blue-400";
    return "text-yellow-400";
  };

  return (
    <div className="p-10 min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white">

      {/* HEADER */}
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">Todo List</h1>

        <div>
          <Link to="/analytics" className="mr-6 text-indigo-300">
            Analytics
          </Link>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
            className="bg-red-600 px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10">

        {/* TASK TABLE */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl">

          <h2 className="text-xl mb-4 font-semibold">Todo List</h2>

          <table className="w-full text-left">
            <thead className="border-b border-white/20">
              <tr>
                <th className="py-2">Task</th>
                <th>Status</th>
                <th>Deadline</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {tasks.map((task) => (
                <tr key={task._id} className="border-b border-white/10">

                  <td className="py-3">{task.title}</td>

                  <td className={getStatusColor(task.status)}>
                    {task.status}
                  </td>

                  <td>
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleString()
                      : "-"}
                  </td>

                  <td className="space-x-2">

                    <select
                      onChange={(e) =>
                        updateTask(task._id, e.target.value)
                      }
                      className="text-black rounded px-2 py-1"
                      defaultValue={task.status}
                    >
                      <option value="yet">Pending</option>
                      <option value="progress">Ongoing</option>
                      <option value="completed">Completed</option>
                    </select>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="bg-red-500 px-2 py-1 rounded text-sm"
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* ADD TASK FORM */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl">

          <h2 className="text-xl mb-4 font-semibold">Add Task</h2>

          <div className="flex flex-col gap-4">

            <input
              placeholder="Enter Task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="p-3 rounded bg-white/20"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="p-3 rounded text-black"
            >
              <option value="yet">Pending</option>
              <option value="progress">Ongoing</option>
              <option value="completed">Completed</option>
            </select>

            <input
              type="datetime-local"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="p-3 rounded text-black"
            />

            <button
              onClick={addTask}
              className="bg-green-600 py-2 rounded-lg"
            >
              Add Task
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}