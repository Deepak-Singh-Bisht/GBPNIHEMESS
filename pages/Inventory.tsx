
import React from 'react';
import { Search, Plus, Filter, AlertTriangle } from 'lucide-react';
import { InventoryItem } from '../types';

const mockInventory: InventoryItem[] = [
  { id: '1', name: 'Basmati Rice', quantity: 250, unit: 'kg', status: 'In Stock', lastUpdated: '2023-10-25' },
  { id: '2', name: 'Refined Oil', quantity: 45, unit: 'Liters', status: 'Low', lastUpdated: '2023-10-24' },
  { id: '3', name: 'Wheat Flour (Atta)', quantity: 500, unit: 'kg', status: 'In Stock', lastUpdated: '2023-10-25' },
  { id: '4', name: 'Salt', quantity: 0, unit: 'kg', status: 'Out of Stock', lastUpdated: '2023-10-20' },
  { id: '5', name: 'Paneer', quantity: 15, unit: 'kg', status: 'Low', lastUpdated: '2023-10-25' },
  { id: '6', name: 'Potatoes', quantity: 120, unit: 'kg', status: 'In Stock', lastUpdated: '2023-10-25' },
];

const Inventory: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Inventory Tracking</h2>
          <p className="text-slate-500 text-sm">Monitor stock levels and manage supplies.</p>
        </div>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-sm">
          <Plus size={18} /> Add New Item
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search items..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>
        <button className="px-4 py-2 border border-slate-200 rounded-lg flex items-center gap-2 text-slate-600 hover:bg-slate-50">
          <Filter size={18} /> Filters
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockInventory.map(item => (
          <div key={item.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            {item.status !== 'In Stock' && (
              <div className={`absolute top-0 right-0 p-1 px-3 text-[10px] font-bold uppercase tracking-widest ${
                item.status === 'Low' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
              }`}>
                {item.status}
              </div>
            )}
            <h4 className="font-bold text-slate-900 text-lg mb-1">{item.name}</h4>
            <p className="text-3xl font-bold text-slate-800 mb-2">
              {item.quantity} <span className="text-sm font-normal text-slate-500">{item.unit}</span>
            </p>
            <div className="flex justify-between items-center text-xs text-slate-400 mt-4 pt-4 border-t">
              <span>Updated: {item.lastUpdated}</span>
              <button className="text-orange-600 font-semibold hover:underline">Edit Stock</button>
            </div>
          </div>
        ))}
      </div>

      {mockInventory.some(i => i.status === 'Out of Stock') && (
        <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-4">
          <div className="bg-red-500 p-2 rounded-lg text-white">
            <AlertTriangle size={24} />
          </div>
          <div className="flex-1">
            <h5 className="font-bold text-red-900">Critical Stock Warning</h5>
            <p className="text-sm text-red-700">Some items are completely out of stock and require immediate restocking for the next meal cycle.</p>
          </div>
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-red-700 transition-colors">
            Order Now
          </button>
        </div>
      )}
    </div>
  );
};

export default Inventory;
