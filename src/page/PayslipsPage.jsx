import React from "react";
import PayslipsTable from "../components/PayslipsTable";
import { useNavigate } from "react-router-dom";
import { FaAngleLeft } from "react-icons/fa6";



const PayslipsPage = () => {
  const navigate = useNavigate();

  // Mock data (replace with API later)
  const payslips = [
    { month: "July 2025", amount: "₹50,000", file: "/dummy-payslip-july.pdf" },
    { month: "June 2025", amount: "₹48,500", file: "/dummy-payslip-june.pdf" },
    { month: "May 2025", amount: "₹47,000", file: "/dummy-payslip-may.pdf" },
  ];

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 font-roboto">
         <div className="my-3">
                <button
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 font-poppins"
                >
                  <FaAngleLeft /> Back
                </button>
              </div>
      <h2 className="text-2xl font-bold mb-6 font-poppins">Payslips</h2>
      <PayslipsTable payslips={payslips} />
    </div>
  );
};

export default PayslipsPage;
