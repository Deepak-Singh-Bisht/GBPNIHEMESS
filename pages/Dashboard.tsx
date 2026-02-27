
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line 
} from 'recharts';
import { 
  Users, 
  TrendingDown, 
  Package, 
  CheckCircle 
} from 'lucide-react';

const mockAttendanceData = [
  { name: 'Mon', count: 420 },
  { name: 'Tue', count: 410 },
  { name: 'Wed', count: 390 },
  { name: 'Thu', count: 415 },
  { name: 'Fri', count: 380 },
  { name: 'Sat', count: 250 },
  { name: 'Sun', count: 210 },
];

const mockWasteData = [
  { name: 'Mon', waste: 12 },
  { name: 'Tue', waste: 8 },
  { name: 'Wed', waste: 15 },
  { name: 'Thu', waste: 5 },
  { name: 'Fri', waste: 10 },
  { name: 'Sat', waste: 4 },
  { name: 'Sun', waste: 6 },
];

const StatCard = ({ title, value, sub, icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
    <div>
      <p className="text-sm text-slate-500 font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-2">{sub}</p>
    </div>
    <div className={`p-3 rounded-lg ${color}`}>
      {icon}
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">Mess Overview</h2>
        <p className="text-slate-500 text-sm">Real-time status of hostel mess operations.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value="450" 
          sub="Registered for current semester"
          icon={<Users className="text-blue-600" />}
          color="bg-blue-50"
        />
        <StatCard 
          title="Meals Today" 
          value="412" 
          sub="Attendance confirmed for Lunch"
          icon={<CheckCircle className="text-green-600" />}
          color="bg-green-50"
        />
        <StatCard 
          title="Waste Prediction" 
          value="8%" 
          sub="Reduced by 2% from last week"
          icon={<TrendingDown className="text-orange-600" />}
          color="bg-orange-50"
        />
        <StatCard 
          title="Inventory Alerts" 
          value="3" 
          sub="Items currently below threshold"
          icon={<Package className="text-red-600" />}
          color="bg-red-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Attendance Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Food Waste Analysis (%)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockWasteData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="waste" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Upcoming Meal (Lunch)</h3>
        <div className="flex items-center gap-6 p-4 bg-orange-50 rounded-lg">
          <img src="https://picsum.photos/100/100?food" alt="Meal" className="w-20 h-20 rounded-lg object-cover" />
          <div>
            <h4 className="font-bold text-slate-900">Paneer Butter Masala & Roti</h4>
            <p className="text-slate-600 text-sm">Estimated Calories: 450 kcal | Portions: 420</p>
            <div className="mt-2 flex gap-2">
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">Protein Rich</span>
              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">Vegetarian</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
