import { useNavigate } from "react-router-dom";

export default function ApplicationCard({ app, onDelete }) {
  const nav = useNavigate();

  return (
    <div className="card">
      <h3>{app.company}</h3>

      <p><b>Role:</b> {app.role}</p>

      {/* ✅ STATUS BADGE ADDED HERE */}
      <p>
        <b>Status:</b>{" "}
       <span className={"badge " + (app.status || "Unknown").replaceAll(" ", "-")}>
  {app.status || "Unknown"}
</span>
      </p>

      <p><b>Applied On:</b> {app.applied_on}</p>

      <div>
        <button onClick={() => nav(`/edit/${app.id}`)}>
          Edit
        </button>

        <button onClick={() => onDelete(app.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}