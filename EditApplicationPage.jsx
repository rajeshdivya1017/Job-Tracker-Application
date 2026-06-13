import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function EditApplicationPage() {
  const { id } = useParams();
  const nav = useNavigate();

  const [data, setData] = useState({
    company: "",
    role: "",
    status: "",
    applied_on: "",
    location: "",
    job_url: "",
    notes: ""
  });

  // Load single application
  const load = async () => {
    const res = await api.get("/api/applications");
    const app = res.data.find((a) => a.id === parseInt(id));
    if (app) setData(app);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    await api.put(`/api/applications/${id}`, data);
    nav("/applications");
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <form className="card" onSubmit={submit}>
          <h2>Edit Application</h2>

          <input
            value={data.company}
            onChange={(e) => setData({ ...data, company: e.target.value })}
            placeholder="Company"
          />

          <input
            value={data.role}
            onChange={(e) => setData({ ...data, role: e.target.value })}
            placeholder="Role"
          />

          <select
            value={data.status}
            onChange={(e) => setData({ ...data, status: e.target.value })}
            >
             <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Offer Received">Offer Received</option>
            <option value="Rejected">Rejected</option>
            </select>

          <input
            type="date"
            value={data.applied_on || ""}
            onChange={(e) => setData({ ...data, applied_on: e.target.value })}
          />

          <input
            value={data.location || ""}
            onChange={(e) => setData({ ...data, location: e.target.value })}
            placeholder="Location"
          />

          <input
            value={data.job_url || ""}
            onChange={(e) => setData({ ...data, job_url: e.target.value })}
            placeholder="Job URL"
          />

          <input
            value={data.notes || ""}
            onChange={(e) => setData({ ...data, notes: e.target.value })}
            placeholder="Notes"
          />

          <button>Update</button>
        </form>
      </div>
    </>
  );
}