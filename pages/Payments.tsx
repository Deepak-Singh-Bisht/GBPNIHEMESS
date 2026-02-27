
import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownLeft,
  DollarSign
} from 'lucide-react';
import { Payment } from '../types';

const MOCK_PAYMENTS: Payment[] = [
  { id: 'PAY-001', studentName: 'Rahul Sharma', amount: 4500, date: '2026-02-25', status: 'Paid', type: 'Monthly Fee' },
  { id: 'PAY-002', studentName: 'Priya Patel', amount: 4500, date: '2026-02-24', status: 'Paid', type: 'Monthly Fee' },
  { id: 'PAY-003', studentName: 'Amit Kumar', amount: 150, date: '2026-02-24', status: 'Paid', type: 'Extra Meal' },
  { id: 'PAY-004', studentName: 'Sneha Gupta', amount: 4500, date: '2026-02-23', status: 'Pending', type: 'Monthly Fee' },
  { id: 'PAY-005', studentName: 'Vikram Singh', amount: 1000, date: '2026-02-22', status: 'Failed', type: 'Recharge' },
  { id: 'PAY-006', studentName: 'Anjali Rao', amount: 4500, date: '2026-02-21', status: 'Paid', type: 'Monthly Fee' },
];

const Payments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Failed': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid': return <CheckCircle2 size={14} />;
      case 'Pending': return <Clock size={14} />;
      case 'Failed': return <AlertCircle size={14} />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Payments & Billing</h2>
          <p className="text-slate-500 text-sm">Manage student fees, extra meal charges, and billing history.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-all shadow-sm shadow-orange-200">
          <Plus size={18} />
          Record Payment
        </button>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <DollarSign size={20} />
            </div>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+12%</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Total Revenue</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">₹2,45,000</h3>
          <p className="text-xs text-slate-400 mt-2">This month so far</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Clock size={20} />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium">Pending Dues</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">₹18,500</h3>
          <p className="text-xs text-slate-400 mt-2">42 students pending</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <CreditCard size={20} />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium">Avg. Payment</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">₹4,250</h3>
          <p className="text-xs text-slate-400 mt-2">Per student / month</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
              <AlertCircle size={20} />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium">Failed Trans.</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">12</h3>
          <p className="text-xs text-slate-400 mt-2">Last 7 days</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by student name or ID..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-slate-600 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
              <Filter size={16} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-slate-600 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_PAYMENTS.filter(p => p.studentName.toLowerCase().includes(searchTerm.toLowerCase())).map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-slate-600">{payment.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold">
                        {payment.studentName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-slate-900">{payment.studentName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">{payment.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">{payment.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-slate-900">₹{payment.amount.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(payment.status)}`}>
                      {getStatusIcon(payment.status)}
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-orange-600 transition-colors">
                      <ArrowUpRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing 6 of 124 transactions</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50">Previous</button>
            <button className="px-3 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>

      {/* Quick Actions / Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-2">Automated Billing</h3>
            <p className="text-slate-400 text-sm mb-6">Set up automatic fee collection and reminders for all students. Reduce manual entry by 90%.</p>
            <button className="px-4 py-2 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors">
              Configure Auto-Pay
            </button>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-10">
            <CreditCard size={160} />
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-orange-900 mb-2">Payment Support</h3>
          <p className="text-orange-800/70 text-sm mb-6">Having issues with transaction reconciliation? Our support team is available 24/7 to help with billing disputes.</p>
          <div className="flex gap-4">
            <button className="text-orange-900 font-bold text-sm underline underline-offset-4">Contact Support</button>
            <button className="text-orange-900 font-bold text-sm underline underline-offset-4">View FAQ</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;
