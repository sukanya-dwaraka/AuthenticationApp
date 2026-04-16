import { useState } from "react";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({});

  const handleRegister = async () => {
    try {
      await axios.post(
        "http://localhost:3200/api/v1/users/register",
        form
      );
      alert("Registered successfully");
      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-3">
      <h1 className="text-2xl font-bold">Register</h1>

      <input placeholder="Name" className="border p-2"
        onChange={(e)=>setForm({...form, name:e.target.value})} />

      <input placeholder="Email" className="border p-2"
        onChange={(e)=>setForm({...form, email:e.target.value})} />

      <input type="password" placeholder="Password" className="border p-2"
        onChange={(e)=>setForm({...form, password:e.target.value})} />

      <button className="bg-green-500 text-white px-4 py-2"
        onClick={handleRegister}>
        Register
      </button>
    </div>
  );
};

export default Register;
