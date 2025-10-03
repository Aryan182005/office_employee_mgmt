import React from "react";

const PayslipsTable = ({ payslips }) => {
  const handleDownload = (file, month) => {
    // Mock download (replace with real API later)
    alert(`Downloading payslip for ${month}`);
    window.open(file, "_blank");
  };

  return (
    <div className="overflow-x-auto font-roboto">
      <table className="w-full border-collapse border border-gray-200 text-sm">
        <thead className="bg-gray-100 font-poppins">
          <tr>
            <th className="border border-gray-200 px-4 py-2 text-left">Month</th>
            <th className="border border-gray-200 px-4 py-2 text-left">Amount</th>
            <th className="border border-gray-200 px-4 py-2 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {payslips.map((p, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="border border-gray-200 px-4 py-2">{p.month}</td>
              <td className="border border-gray-200 px-4 py-2">{p.amount}</td>
              <td className="border border-gray-200 px-4 py-2 text-center">
                <button
                  onClick={() => handleDownload(p.file, p.month)}
                  className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition font-poppins"
                >
                  📄 Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PayslipsTable;
