import React from "react";
import AttendanceTable from "./AttendanceTable";

const AttendanceRecords = () => {
  const records = [
    { date: "2025-08-01", status: "Present" },
    { date: "2025-08-02", status: "Absent" },
    { date: "2025-08-03", status: "Present" },
    { date: "2025-08-04", status: "Present" },
  ];

  return (
    <div className="bg-white p-6 rounded-md shadow-sm">
      <h3 className="text-xl font-semibold mb-4">Monthly Attendance</h3>
      <AttendanceTable records={records} />
    </div>
  );
};

export default AttendanceRecords;
