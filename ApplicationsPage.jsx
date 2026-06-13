import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function ApplicationsPage() {
  const [apps, setApps] = useState([]);
  const nav = useNavigate();

  const load = async () => {
    const res = await api.get("/api/applications");
    setApps(res.data);
  };

  const del = async (id) => {
  await api.delete(`/api/applications/${id}`);

  alert("Deleted successfully");

  load();
};

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Applications</h2>

        {apps.map((a) => (
          <div className="card" key={a.id}>
            <h3>{a.company}</h3>
            <p>{a.role}</p>
            <p>{a.status}</p>

            <button onClick={() => nav(`/edit/${a.id}`)}>Edit</button>
            <button onClick={() => del(a.id)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}