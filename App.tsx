
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MenuManagement from './pages/MenuManagement';
import FeedbackAnalysis from './pages/FeedbackAnalysis';
import Inventory from './pages/Inventory';
import Payments from './pages/Payments';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/menu" element={<MenuManagement />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/feedback" element={<FeedbackAnalysis />} />
            <Route path="/attendance" element={<AttendanceView />} />
            <Route path="/payments" element={<Payments />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

const AttendanceView = () => (
  <div className="space-y-6">
     <header>
        <h2 className="text-2xl font-bold text-slate-800">Meal Attendance</h2>
        <p className="text-slate-500 text-sm">Monitor student turnout and skip-meal requests.</p>
      </header>
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center flex flex-col items-center justify-center min-h-[400px]">
        <img src="https://picsum.photos/400/200?abstract" alt="Placeholder" className="rounded-xl mb-6 opacity-80" />
        <h3 className="text-xl font-bold text-slate-900 mb-2">Detailed Attendance Module</h3>
        <p className="text-slate-500 max-w-md mx-auto mb-6">
          This section handles QR-code scanning, student IDs, and manual overrides. Integrating with hostel biometric systems for high-precision tracking.
        </p>
        <button className="px-6 py-2 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 transition-colors">
          Initialize Attendance System
        </button>
      </div>
  </div>
);

export default App;
