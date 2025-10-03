import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminAnnouncement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [newAnn, setNewAnn] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("announcements")) || [];
    setAnnouncements(saved);
  }, []);

  const handleAdd = () => {
    if (newAnn.trim() === "") return;

    const updated = [
      ...announcements,
      { id: Date.now(), title: "Announcement", message: newAnn },
    ];
    localStorage.setItem("announcements", JSON.stringify(updated));
    setAnnouncements(updated);

    // Trigger custom event to notify User panel
    window.dispatchEvent(new Event("announcementsUpdated"));

    setNewAnn("");
  };

  const handleBack = () => navigate(-1);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-3">📌 Add Announcements</h2>

      <input
        type="text"
        value={newAnn}
        onChange={(e) => setNewAnn(e.target.value)}
        placeholder="Enter announcement..."
        className="border p-2 rounded mr-2 w-3/4"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
      >
        Add
      </button>

      <button
        onClick={handleBack}
        className="bg-gray-400 text-white px-4 py-2 rounded"
      >
        Back
      </button>

      <ul className="mt-4 space-y-2">
        {announcements.map((a) => (
          <li key={a.id} className="bg-gray-100 p-2 rounded">
            📢 {a.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminAnnouncement;
