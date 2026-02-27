
import React from 'react';
import { 
  LayoutDashboard, 
  Utensils, 
  ClipboardList, 
  Package, 
  MessageSquareQuote, 
  Users,
  CreditCard
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Menu Planning', path: '/menu', icon: <Utensils size={20} /> },
    { name: 'Attendance', path: '/attendance', icon: <ClipboardList size={20} /> },
    { name: 'Inventory', path: '/inventory', icon: <Package size={20} /> },
    { name: 'Payments', path: '/payments', icon: <CreditCard size={20} /> },
    { name: 'Feedback AI', path: '/feedback', icon: <MessageSquareQuote size={20} /> },
  ];

  return (
    <div className="w-64 bg-white h-screen border-r border-slate-200 fixed left-0 top-0 flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <h1 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <Utensils /> MessPro
        </h1>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-orange-50 text-orange-600 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
            AD
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Admin User</p>
            <p className="text-xs text-slate-500">Mess Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
