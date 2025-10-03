import React from 'react';

export const WelcomeMessage = ({ username }) => {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome back, {username}! 👋
      </h1>
      <p className="text-gray-600 mt-2">Here’s what’s happening today:</p>
    </div>
  );
};
