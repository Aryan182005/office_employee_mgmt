import React, { useState } from "react";

const LeaveRequestForm = ({ onLeaveSubmit }) => {
  const [form, setForm] = useState({ from: "", to: "", reason: "" });
  const [tooltip, setTooltip] = useState(""); // Toast message

  // Today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (onLeaveSubmit) {
      onLeaveSubmit(form); // Send leave to parent
      setTooltip("Leave request submitted successfully!");
    } else {
      setTooltip("Something went wrong!");
    }

    setForm({ from: "", to: "", reason: "" }); // Reset form

    // Hide toast after 3 seconds
    setTimeout(() => setTooltip(""), 3000);
  };

  return (
    <div className="relative">
      <form
        className="space-y-4 bg-gray-50 p-6 rounded-md shadow-sm"
        onSubmit={handleSubmit}
      >
        <h3 className="text-xl font-semibold mb-4">Request Leave</h3>

        <div>
          <label className="block font-medium mb-1">From Date</label>
          <input
            type="date"
            name="from"
            value={form.from}
            onChange={handleChange}
            min={today}
            className="w-full border rounded-md px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">To Date</label>
          <input
            type="date"
            name="to"
            value={form.to}
            onChange={handleChange}
            min={form.from || today}
            className="w-full border rounded-md px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Reason</label>
          <textarea
            name="reason"
            value={form.reason}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
            rows="3"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md w-full"
        >
          Submit Request
        </button>
      </form>

      {/* Toast message */}
      {tooltip && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-md">
          {tooltip}
        </div>
      )}
    </div>
  );
};

export default LeaveRequestForm;
