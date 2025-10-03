import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AttendanceRecords from "../components/AttendanceRecords";
import LeaveRequestForm from "../components/LeaveRequestForm";
import LeaveStatus from "../components/LeaveStatus"; // ✅ New page
import { FaAngleLeft } from "react-icons/fa6";

const AttendancePage = () => {
  const [activeTab, setActiveTab] = useState("records");
  const [leaves, setLeaves] = useState([]); // ✅ Store submitted leaves
  const navigate = useNavigate();

  const handleLeaveSubmit = (leave) => {
    setLeaves((prev) => [...prev, leave]); // Add new leave to state
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 font-roboto">
      {/* Back Button */}
      <div className="my-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 font-poppins"
        >
          <FaAngleLeft /> Back
        </button>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold font-poppins">Attendance</h2>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          className={`px-4 py-2 rounded-md font-poppins ${
            activeTab === "records"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("records")}
        >
          Monthly Records
        </button>
        <button
          className={`px-4 py-2 rounded-md font-poppins ${
            activeTab === "leave"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("leave")}
        >
          Request Leave
        </button>
        <button
          className={`px-4 py-2 rounded-md font-poppins ${
            activeTab === "status"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setActiveTab("status")}
        >
          Leave Status
        </button>
      </div>

      {/* Content */}
      <div>
        {activeTab === "records" && <AttendanceRecords />}
        {activeTab === "leave" && <LeaveRequestForm onLeaveSubmit={handleLeaveSubmit} />}
        {activeTab === "status" && <LeaveStatus leaves={leaves} />}
      </div>
    </div>
  );
};

export default AttendancePage;
