import React, { useState, useEffect } from "react";

export const AnnouncementsPage = () => {
  const [announcements, setAnnouncements] = useState([]);

  const loadData = () => {
    const saved = JSON.parse(localStorage.getItem("announcements")) || [];
    setAnnouncements(saved);
  };

  useEffect(() => {
    loadData();

    // Listen to both storage changes (other tabs) and custom event (same tab)
    const handleUpdate = () => loadData();

    window.addEventListener("storage", handleUpdate);
    window.addEventListener("announcementsUpdated", handleUpdate);

    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("announcementsUpdated", handleUpdate);
    };
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📢 Announcements</h1>

      {announcements.length === 0 ? (
        <p>No announcements yet.</p>
      ) : (
        <ul className="space-y-4">
          {announcements.map((item) => (
            <li
              key={item.id}
              className="p-4 bg-yellow-100 rounded-lg shadow hover:bg-yellow-200 transition"
            >
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-gray-700">{item.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
