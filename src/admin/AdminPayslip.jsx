import React from "react";

const AdminPayslip = () => {
  return (
    <div className="p-6">
      <h2>📌 Payslip Management</h2>
      <p>અહીં employees ની payslip generate અને view કરી શકાશે.</p>

      <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Month</th>
            <th>Salary</th>
            <th>Download</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aryan Sharma</td>
            <td>September 2025</td>
            <td>₹20,000</td>
            <td>
              <button>Download PDF</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AdminPayslip;
