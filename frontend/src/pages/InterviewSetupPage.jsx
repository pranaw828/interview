import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import { PlayCircle, Settings, Sliders, Cpu, HelpCircle, RefreshCw } from 'lucide-react';

export default function InterviewSetupPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [targetRole, setTargetRole] = useState(user?.targetRole || 'Java Backend Developer');
  const [interviewType, setInterviewType] = useState('TECHNICAL');
  const [difficulty, setDifficulty] = useState('MEDIUM');
  const [totalQuestions, setTotalQuestions] = useState(5);
  const [answerMode, setAnswerMode] = useState('TEXT');
  const [loading, setLoading] = useState(false);

  const jobRoleOptions = [
    "Java Backend Developer",
    "Full Stack Developer",
    "Software Engineer",
    "React Frontend Developer",
    "Python / Django Developer",
    "DevOps / Cloud Engineer",
    "Data Analyst / Data Scientist",
    "Machine Learning Engineer",
    "Product Support Engineer",
    "Android / Mobile Developer",
    "QA / Automation Engineer",
    "Cybersecurity Analyst"
  ];

  const handleStart = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axiosClient.post('/interviews', {
        targetRole,
        interviewType,
        difficulty,
        totalQuestions,
        answerMode,
      });
      navigate(`/interview/${res.data.id}`);
    } catch (err) {
      console.error('Failed to create interview session', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 max-w-4xl mx-auto space-y-8">
          
          <div>
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
              <Sliders className="w-7 h-7 text-blue-400" />
              Configure AI Mock Interview
            </h1>
            <p className="text-xs text-slate-400 mt-1">Customize interview parameters. AI will dynamically generate questions from your CV and target role.</p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-8">
            <form onSubmit={handleStart} className="space-y-6">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Target Job Role</label>
                <select
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition-colors"
                >
                  {jobRoleOptions.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Interview Focus Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {['TECHNICAL', 'HR', 'BEHAVIORAL', 'PROJECT', 'MIXED'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setInterviewType(t)}
                      className={`py-3 px-3 rounded-xl text-xs font-bold transition-all border ${
                        interviewType === t
                          ? 'bg-blue-600/20 text-blue-400 border-blue-500/50 shadow-md shadow-blue-500/10'
                          : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Difficulty Level</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['EASY', 'MEDIUM', 'HARD', 'EXPERT'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficulty(d)}
                      className={`py-3 px-3 rounded-xl text-xs font-bold transition-all border ${
                        difficulty === d
                          ? 'bg-indigo-600/20 text-indigo-400 border-indigo-500/50 shadow-md shadow-indigo-500/10'
                          : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Number of Questions</label>
                <div className="grid grid-cols-4 gap-3">
                  {[5, 10, 15, 20].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTotalQuestions(num)}
                      className={`py-3 px-3 rounded-xl text-xs font-bold transition-all border ${
                        totalQuestions === num
                          ? 'bg-purple-600/20 text-purple-400 border-purple-500/50 shadow-md'
                          : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {num} Questions
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-extrabold text-base hover:from-blue-500 hover:to-purple-500 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Initializing AI Interview Session...
                  </>
                ) : (
                  <>
                    <PlayCircle className="w-6 h-6" />
                    Start Interview Session Now
                  </>
                )}
              </button>
            </form>
          </div>

        </main>
      </div>
    </div>
  );
}
