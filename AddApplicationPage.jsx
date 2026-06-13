import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AddApplicationPage() {
  const nav = useNavigate();
  const [data, setData] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/api/applications", data);
    nav("/applications");
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <form className="card" onSubmit={submit}>
          <h2>Add Application</h2>

          <input placeholder="Company"
            onChange={(e) => setData({ ...data, company: e.target.value })}
          />

          <input placeholder="Role"
            onChange={(e) => setData({ ...data, role: e.target.value })}
          />

         <select
            onChange={(e) => setData({ ...data, status: e.target.value })}
             defaultValue="Applied"
            >
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Offer Received">Offer Received</option>
            <option value="Rejected">Rejected</option>
            </select>

          <input type="date"
            onChange={(e) => setData({ ...data, applied_on: e.target.value })}
          />

          <button>Add</button>
        </form>
      </div>
    </>
  );
}