
import React, { useState } from 'react';
import { generateWeeklyMenu } from '../services/geminiService';
import { Sparkles, Save, RotateCcw, AlertCircle } from 'lucide-react';
import { MenuItem } from '../types';

const MenuManagement: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState('High protein, North Indian style, include one continental dinner');
  const [menu, setMenu] = useState<MenuItem[]>([]);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateWeeklyMenu(preferences);
      setMenu(result);
    } catch (error) {
      console.error("Failed to generate menu", error);
    } finally {
      setLoading(false);
    }
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const meals = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Smart Menu Planner</h2>
          <p className="text-slate-500 text-sm">Optimize nutrition and variety using AI.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <RotateCcw size={18} /> Reset
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
            <Save size={18} /> Save Weekly Menu
          </button>
        </div>
      </header>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <label className="block text-sm font-semibold text-slate-700">Generation Preferences</label>
        <div className="flex gap-4">
          <textarea
            className="flex-1 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none"
            rows={2}
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="e.g. Include more seasonal fruits, low spice on weekdays..."
          />
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-orange-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Thinking...' : <><Sparkles size={18} /> Generate</>}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <thead>
            <tr className="bg-slate-50 text-left">
              <th className="p-4 font-bold text-slate-700 border-b w-32">Day</th>
              {meals.map(m => (
                <th key={m} className="p-4 font-bold text-slate-700 border-b">{m}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map(day => (
              <tr key={day} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                <td className="p-4 font-semibold text-slate-900 bg-slate-50/50">{day}</td>
                {meals.map(meal => {
                  const item = menu.find(i => i.day === day && i.meal === meal);
                  return (
                    <td key={`${day}-${meal}`} className="p-4 min-w-[200px]">
                      {item ? (
                        <div>
                          <p className="text-slate-900 font-medium">{item.dish}</p>
                          <span className="text-xs text-slate-400 font-mono">{item.calories} kcal</span>
                        </div>
                      ) : (
                        <span className="text-slate-300 text-xs italic">No data</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!menu.length && !loading && (
        <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
          <AlertCircle size={48} className="text-slate-300 mb-4" />
          <p className="text-slate-500 font-medium text-lg">Your menu is currently empty.</p>
          <p className="text-slate-400 text-sm">Hit "Generate" to create an AI-powered weekly schedule.</p>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;
