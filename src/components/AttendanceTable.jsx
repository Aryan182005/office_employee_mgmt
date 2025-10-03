import React from "react";

const AttendanceTable = ({ records }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-200 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-200 px-4 py-2">Date</th>
            <th className="border border-gray-200 px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="border border-gray-200 px-4 py-2 text-center">
                {rec.date}
              </td>
              <td
                className={`border border-gray-200 px-4 py-2 font-medium text-center ${
                  rec.status === "Present" ? "text-green-600" : "text-red-600"
                }`}
              >
                {rec.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
