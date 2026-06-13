import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import ApplicationsPage from "./pages/ApplicationsPage";
import AddApplicationPage from "./pages/AddApplicationPage";
import EditApplicationPage from "./pages/EditApplicationPage";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/dashboard" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />

      <Route path="/applications" element={
        <ProtectedRoute><ApplicationsPage /></ProtectedRoute>
      } />

      <Route path="/add" element={
        <ProtectedRoute><AddApplicationPage /></ProtectedRoute>
      } />

      <Route path="/edit/:id" element={
        <ProtectedRoute><EditApplicationPage /></ProtectedRoute>
      } />
    </Routes>
  );
}