import React from "react";

const LeaveStatus = ({ leaves }) => {
  if (leaves.length === 0) {
    return <p className="text-gray-500">No leave requests submitted yet.</p>;
  }

  return (
    <div className="space-y-4">
      {leaves.map((leave, index) => (
        <div
          key={index}
          className="border p-4 rounded-md shadow-sm bg-gray-50"
        >
          <p><strong>From:</strong> {leave.from}</p>
          <p><strong>To:</strong> {leave.to}</p>
          <p><strong>Reason:</strong> {leave.reason}</p>
        </div>
      ))}
    </div>
  );
};

export default LeaveStatus;
