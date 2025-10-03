import React from 'react';
import { Link } from 'react-router-dom';

export const QuickLinks = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Link
        to="/profile"
        className="p-4 bg-blue-100 rounded-lg text-blue-700 font-semibold hover:bg-blue-200 transition"
      >
        👤 Profile
      </Link>

      <Link
        to="/announcements"
        className="p-4 bg-green-100 rounded-lg text-green-700 font-semibold hover:bg-green-200 transition"
      >
        📢 Announcements
      </Link>
    </div>
  );
};
