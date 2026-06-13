import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import ApplicationCard from "../components/ApplicationCard";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [apps, setApps] = useState([]);
  const [title, setTitle] = useState("Dashboard View");

  const loadStats = async () => {
    const res = await api.get("/api/applications/stats");
    setStats(res.data);
  };

  const loadAll = async () => {
    const res = await api.get("/api/applications");
    setApps(res.data);
    setTitle("All Applications");
  };

  const loadByStatus = async (status) => {
    const res = await api.get(`/api/applications/by-status/${status}`);
    setApps(res.data);
    setTitle(`${status} Applications`);
  };

  useEffect(() => {
    loadStats();
    loadAll();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>{title}</h2>

        {/* DASHBOARD STATS (CLICKABLE) */}
        <div className="grid">
          <div className="card click" onClick={loadAll}>
            Total: {stats.total}
          </div>

          <div className="card click" onClick={() => loadByStatus("Applied")}>
            Applied: {stats.applied}
          </div>

          <div className="card click" onClick={() => loadByStatus("Shortlisted")}>
            Shortlisted: {stats.shortlisted}
          </div>

          <div className="card click" onClick={() => loadByStatus("Interview Scheduled")}>
            Interview: {stats.interview}
          </div>

          <div className="card click" onClick={() => loadByStatus("Offer Received")}>
            Offer: {stats.offer}
          </div>

          <div className="card click" onClick={() => loadByStatus("Rejected")}>
            Rejected: {stats.rejected}
          </div>
        </div>

        {/* APPLICATION LIST */}
        <div style={{ marginTop: "20px" }}>
          {apps.map((a) => (
            <ApplicationCard key={a.id} app={a} />
          ))}
        </div>
      </div>
    </>
  );
}