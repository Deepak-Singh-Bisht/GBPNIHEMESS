
import React, { useState } from 'react';
import { analyzeFeedback } from '../services/geminiService';
import { MessageSquare, Star, BrainCircuit, ChevronRight, Clock } from 'lucide-react';
import { Feedback } from '../types';

const mockFeedbacks: Feedback[] = [
  { id: '1', studentName: 'John Doe', rating: 4, comment: 'The breakfast was really good today, especially the parathas!', date: '2023-10-25', category: 'Quality' },
  { id: '2', studentName: 'Jane Smith', rating: 2, comment: 'Dinner was too spicy. My stomach hurts.', date: '2023-10-24', category: 'Quality' },
  { id: '3', studentName: 'Rahul Kumar', rating: 3, comment: 'Hygiene in the washing area needs improvement.', date: '2023-10-24', category: 'Hygiene' },
  { id: '4', studentName: 'Alice Wong', rating: 5, comment: 'I love the new variety of snacks.', date: '2023-10-23', category: 'Variety' },
  { id: '5', studentName: 'Bob Brown', rating: 2, comment: 'Service is slow during lunch peaks. Long queues.', date: '2023-10-23', category: 'Service' },
];

const FeedbackAnalysis: React.FC = () => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const result = await analyzeFeedback(mockFeedbacks);
      setAnalysis(result || 'No analysis available.');
    } catch (error) {
      console.error(error);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Feedback Insights</h2>
          <p className="text-slate-500 text-sm">Student reviews processed with Sentiment Analysis.</p>
        </div>
        <button 
          onClick={handleAnalyze}
          disabled={analyzing}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-colors disabled:opacity-50 shadow-md"
        >
          {analyzing ? 'Processing...' : <><BrainCircuit size={18} /> Analyze with Gemini AI</>}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-800">Recent Feedbacks</h3>
          <div className="space-y-4">
            {mockFeedbacks.map((f) => (
              <div key={f.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex gap-4">
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                    f.rating >= 4 ? 'bg-green-500' : f.rating >= 3 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}>
                    {f.rating}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-slate-900">{f.studentName}</h4>
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12}/> {f.date}</span>
                  </div>
                  <p className="text-slate-600 text-sm italic">"{f.comment}"</p>
                  <div className="mt-3">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-2 py-1 bg-slate-100 rounded-full">{f.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 text-indigo-600">
              <BrainCircuit size={20} /> AI Analysis Report
            </h3>
            {analysis ? (
              <div className="prose prose-sm text-slate-600 space-y-4 leading-relaxed whitespace-pre-line">
                {analysis}
              </div>
            ) : (
              <div className="text-center py-10">
                <MessageSquare size={48} className="mx-auto text-slate-200 mb-4" />
                <p className="text-slate-400 text-sm">Click Analyze to generate report.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAnalysis;
