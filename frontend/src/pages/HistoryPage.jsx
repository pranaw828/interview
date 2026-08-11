import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import axiosClient from '../api/axiosClient';
import { History, Award, PlayCircle, ArrowRight, RefreshCw, Calendar, TrendingUp } from 'lucide-react';

export default function HistoryPage() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axiosClient.get('/interviews');
        setInterviews(res.data);
      } catch (err) {
        console.error('Failed to fetch interview history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100 selection:bg-blue-600">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto space-y-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
                <History className="w-7 h-7 text-indigo-400" />
                Interview Session History & Analytics
              </h1>
              <p className="text-xs text-slate-400 mt-1">Review past mock interview sessions, overall score progression, and detailed feedback.</p>
            </div>

            <Link
              to="/interview/setup"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
            >
              <PlayCircle className="w-4 h-4" /> Start New Interview
            </Link>
          </div>

          {/* History List */}
          <div className="space-y-4">
            {interviews.length > 0 ? (
              interviews.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-3xl glass-card border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-card-hover"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex flex-col items-center justify-center text-white font-extrabold shadow-md">
                      <span className="text-lg">{item.overallScore || 0}</span>
                      <span className="text-[9px] uppercase font-semibold text-blue-200">Score</span>
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-white">{item.targetRole}</h4>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(item.startedAt).toLocaleDateString()}</span>
                        <span>Type: <strong className="text-slate-200">{item.interviewType}</strong></span>
                        <span>Difficulty: <strong className="text-slate-200">{item.difficulty}</strong></span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/interview/${item.id}/report`}
                    className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700/80 text-xs font-semibold text-blue-400 hover:text-white hover:bg-slate-700 transition-colors flex items-center gap-1.5"
                  >
                    View Report <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))
            ) : (
              <div className="p-12 rounded-3xl glass-card border border-slate-800 text-center space-y-3">
                <Award className="w-12 h-12 text-slate-600 mx-auto" />
                <h4 className="text-base font-bold text-slate-300">No mock interview sessions recorded yet</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">Start an interview session to calibrate your candidate skills and generate detailed performance reports.</p>
                <Link to="/interview/setup" className="inline-block text-xs font-bold text-blue-400 hover:underline mt-2">Start Session</Link>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
