import React from "react";

const AdminLeave = () => {
  return (
    <div className="p-6">
      <h2>📌 Leave Requests</h2>
      <p>અહીં employees leave requests approve/reject કરી શકાશે.</p>

      <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aryan Sharma</td>
            <td>01-10-2025</td>
            <td>02-10-2025</td>
            <td>Exam</td>
            <td>
              <button>Approve</button>
              <button style={{ marginLeft: "10px" }}>Reject</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AdminLeave;
