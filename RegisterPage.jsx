import { useState } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {
  const nav = useNavigate();
  const [data, setData] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/api/register", data);
    nav("/");
  };

  return (
    <div className="container">
      <form className="card" onSubmit={submit}>
        <h2>Register</h2>

        <input placeholder="Username"
          onChange={(e) => setData({ ...data, username: e.target.value })}
        />

        <input placeholder="Email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input type="password" placeholder="Password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button>Register</button>
      </form>
    </div>
  );
}