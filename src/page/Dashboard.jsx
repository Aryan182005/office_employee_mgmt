import React from 'react';
import { WelcomeMessage } from '../components/WelcomeMessage';
import { QuickLinks } from '../components/QuickLinks';

export const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <WelcomeMessage username="Aryan" />
        <QuickLinks />
      </div>
    </div>
  );
};
