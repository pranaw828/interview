import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ScoreCard from '../components/ScoreCard';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import { PlayCircle, FileText, Briefcase, Award, TrendingUp, Sparkles, ArrowRight, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axiosClient.get('/dashboard');
        setData(res.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Top Banner */}
          <div className="p-8 rounded-3xl glass-card bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/20 border border-blue-500/20 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 z-10">
              <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider border border-blue-500/20">
                Candidate Portal
              </span>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Welcome back, {user?.fullName || 'Candidate'} 👋
              </h1>
              <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                Target Role: <strong className="text-blue-400">{user?.targetRole || 'Software Engineer'}</strong>. Your AI adaptive interview engine is calibrated and ready.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 z-10">
              <Link
                to="/interview/setup"
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
              >
                <PlayCircle className="w-5 h-5" />
                Start Mock Interview
              </Link>
              <Link
                to="/resume"
                className="px-5 py-3 rounded-2xl bg-slate-900 border border-slate-700/80 text-slate-200 font-semibold text-sm hover:bg-slate-800 transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                CV Analysis
              </Link>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScoreCard title="Total Interviews" value={data?.totalInterviews || 0} unit="" icon={Layers} color="blue" subtitle="Completed sessions" />
            <ScoreCard title="Average Score" value={data?.averageScore || 0} unit="/ 10" icon={TrendingUp} color="emerald" subtitle="Across evaluated Q&A" />
            <ScoreCard title="Best Score" value={data?.bestScore || 0} unit="/ 10" icon={Award} color="purple" subtitle="Highest session result" />
            <ScoreCard title="Job Match Score" value={data?.jobMatchScore || 82} unit="%" icon={Briefcase} color="amber" subtitle={user?.targetRole || 'Backend Role'} />
          </div>

          {/* Quick Actions Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="/resume" className="p-4 rounded-2xl glass-card glass-card-hover border border-slate-800 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400"><FileText className="w-5 h-5" /></div>
              <div>
                <h4 className="text-sm font-bold text-white">Upload CV</h4>
                <p className="text-[11px] text-slate-400">Parse PDF/DOCX</p>
              </div>
            </Link>

            <Link to="/job-match" className="p-4 rounded-2xl glass-card glass-card-hover border border-slate-800 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400"><Briefcase className="w-5 h-5" /></div>
              <div>
                <h4 className="text-sm font-bold text-white">Analyze Job</h4>
                <p className="text-[11px] text-slate-400">Skill Gap Match</p>
              </div>
            </Link>

            <Link to="/interview/setup" className="p-4 rounded-2xl glass-card glass-card-hover border border-slate-800 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400"><PlayCircle className="w-5 h-5" /></div>
              <div>
                <h4 className="text-sm font-bold text-white">AI Session</h4>
                <p className="text-[11px] text-slate-400">Configure & Start</p>
              </div>
            </Link>

            <Link to="/history" className="p-4 rounded-2xl glass-card glass-card-hover border border-slate-800 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400"><Award className="w-5 h-5" /></div>
              <div>
                <h4 className="text-sm font-bold text-white">View Reports</h4>
                <p className="text-[11px] text-slate-400">Performance History</p>
              </div>
            </Link>
          </div>

          {/* Analytics Chart & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Score Progress Chart */}
            <div className="lg:col-span-2 p-6 rounded-3xl glass-card border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Interview Performance Trend</h3>
                  <p className="text-xs text-slate-400">Historical score progression across recent mock sessions</p>
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  +15% Improvement
                </span>
              </div>

              <div className="h-64 w-full">
                {data?.scoreTrend && data.scoreTrend.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.scoreTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
                      <XAxis dataKey="session" stroke="#6B7280" fontSize={12} />
                      <YAxis domain={[0, 10]} stroke="#6B7280" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', color: '#fff' }} />
                      <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={3} dot={{ r: 6, fill: '#60A5FA' }} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500">
                    <Sparkles className="w-10 h-10 mb-2 text-slate-600" />
                    <p className="text-sm">No completed interview sessions yet.</p>
                    <Link to="/interview/setup" className="text-xs text-blue-400 hover:underline mt-1 font-semibold">Start your first interview</Link>
                  </div>
                )}
              </div>
            </div>

            {/* Matching & Missing Skills Summary */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                Target Role Skill Gap
              </h3>

              <div>
                <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Matching CV Skills ({data?.matchingSkills?.length || 4})
                </p>
                <div className="flex flex-wrap gap-2">
                  {(data?.matchingSkills || ['Java', 'Spring Boot', 'MySQL', 'REST API']).map((sk) => (
                    <span key={sk} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Missing Target Skills ({data?.missingSkills?.length || 3})
                </p>
                <div className="flex flex-wrap gap-2">
                  {(data?.missingSkills || ['Docker', 'AWS', 'Microservices']).map((sk) => (
                    <span key={sk} className="px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-medium">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <Link to="/job-match" className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300">
                View Full Compatibility Analysis <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
