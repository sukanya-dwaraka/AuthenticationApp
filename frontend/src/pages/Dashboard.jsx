import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await axios.get(
      "http://localhost:3200/api/v1/tasks",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setTasks(res.data);
  };
  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/";
  }
}, []);

  const addTask = async () => {
    await axios.post(
      "http://localhost:3200/api/v1/tasks",
      { title },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(
      `http://localhost:3200/api/v1/tasks/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchTasks();
  };

  useEffect(() => {
    if (!token) {
      window.location.href = "/";
    } else {
      fetchTasks();
    }
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Dashboard</h1>

      <div className="flex gap-2 my-4">
        <input
          className="border p-2"
          placeholder="New task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-4"
          onClick={addTask}>
          Add
        </button>
      </div>

      {tasks.map((t) => (
        <div key={t._id} className="border p-2 mb-2 flex justify-between">
          <p>{t.title}</p>
          <button className="text-red-500"
            onClick={() => deleteTask(t._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;