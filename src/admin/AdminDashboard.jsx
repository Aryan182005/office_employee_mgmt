import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const admin = {
    name: "Aryan Sharma",
    email: "aryan@example.com",
    role: "Admin",
    photo: "https://via.placeholder.com/100"
  };

  const handleLogout = () => {
    // Clear session/local storage or any auth token
    localStorage.clear();
    sessionStorage.clear();

    // Redirect to login page
    navigate("/ ");
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "250px", background: "#2c3e50", color: "white", padding: "20px" }}>
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <img
            src={admin.photo}
            alt="Admin"
            style={{ borderRadius: "50%", width: "80px", height: "80px" }}
          />
          <h3>{admin.name}</h3>
          <p>{admin.email}</p>
          <small>{admin.role}</small>
        </div>

        {/* Navigation Menu */}
        <nav>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2.2" }}>
            <li><Link to="attendance" style={{ color: "white" }}> Attendance</Link></li>
            <li><Link to="leave" style={{ color: "white" }}> Leave</Link></li>
            <li><Link to="announcements" style={{ color: "white" }}> Announcement</Link></li>
            <li><Link to="payslip" style={{ color: "white" }}> Payslip</Link></li>
          </ul>
        </nav>

        {/* Logout Button */}
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <button
            onClick={handleLogout}
            style={{
              background: "#e74c3c",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h2>Admin Dashboard</h2>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;
