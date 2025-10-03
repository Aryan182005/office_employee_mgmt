import React from "react";

const AdminAttendance = () => {
  return (
    <div className="p-6">
      <h2>📌 Attendance Management</h2>
      <p>અહીં employees ની attendance view અને manage કરી શકાશે.</p>
      {/* Table for attendance */}
      <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aryan Sharma</td>
            <td>01-10-2025</td>
            <td>Present</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AdminAttendance;
