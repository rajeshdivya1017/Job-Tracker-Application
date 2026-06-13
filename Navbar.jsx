import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();

  const logout = async () => {
    localStorage.clear();
    nav("/");
  };

  return (
    <div className="navbar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/applications">Applications</Link>
      <Link to="/add">Add Job</Link>
      <button onClick={logout}>Logout</button>
    </div>
  );
}