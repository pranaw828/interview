import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import { Briefcase, CheckCircle2, AlertTriangle, Sparkles, Target, BarChart2, Lightbulb, RefreshCw } from 'lucide-react';

export default function JobMatchPage() {
  const { user } = useAuth();
  const [targetRole, setTargetRole] = useState(user?.targetRole || 'Java Backend Developer');
  const [jobDescriptionText, setJobDescriptionText] = useState('');
  const [matchResult, setMatchResult] = useState(null);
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

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (jobDescriptionText.trim()) {
        await axiosClient.post('/jobs/analyze', { targetRole, jobDescriptionText });
      }
      const res = await axiosClient.post('/jobs/match', { targetRole, jobDescriptionText });
      setMatchResult(res.data);
    } catch (err) {
      console.error('Job match analysis failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto space-y-8">
          
          <div>
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
              <Briefcase className="w-7 h-7 text-purple-400" />
              Target Job Role & Job Description Analysis
            </h1>
            <p className="text-xs text-slate-400 mt-1">Compare your active CV against target role requirements to identify missing skills and readiness.</p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-6">
            <form onSubmit={handleAnalyze} className="space-y-6">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Target Job Role Suggestion</label>
                <div className="relative">
                  <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm text-slate-100 focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    {jobRoleOptions.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Job Description Text (Optional)
                </label>
                <textarea
                  rows={5}
                  value={jobDescriptionText}
                  onChange={(e) => setJobDescriptionText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm text-slate-100 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Paste job posting description or key technical requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg shadow-purple-600/30 flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Calculating Job Compatibility...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Run Job Compatibility Match
                  </>
                )}
              </button>
            </form>
          </div>

          {matchResult && (
            <div className="space-y-8">
              
              <div className="p-8 rounded-3xl glass-card bg-gradient-to-r from-purple-900/30 via-indigo-900/20 to-slate-900 border border-purple-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex flex-col items-center justify-center text-white shadow-2xl">
                    <span className="text-3xl font-extrabold">{matchResult.overallMatchScore}%</span>
                    <span className="text-[10px] text-purple-200 uppercase font-semibold">Match Score</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-white">Job Compatibility Result</h3>
                    <p className="text-sm text-slate-300 mt-1">
                      Target Role: <span className="text-purple-400 font-semibold">{targetRole}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-indigo-400" />
                  Category Score Breakdown
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                      <span>Technical Skills</span>
                      <span>{matchResult.technicalSkillsMatch}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${matchResult.technicalSkillsMatch}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                      <span>Projects Relevance</span>
                      <span>{matchResult.projectsMatch}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: `${matchResult.projectsMatch}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                      <span>Education Requirements</span>
                      <span>{matchResult.educationMatch}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${matchResult.educationMatch}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                      <span>Experience Alignment</span>
                      <span>{matchResult.experienceMatch}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: `${matchResult.experienceMatch}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    Matching Skills ({matchResult.matchingSkills?.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {matchResult.matchingSkills?.map((s) => (
                      <span key={s} className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-rose-400" />
                    Missing Skills ({matchResult.missingSkills?.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {matchResult.missingSkills?.map((s) => (
                      <span key={s} className="px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold">
                        ✗ {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl glass-card bg-slate-900/80 border border-purple-500/30 flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-purple-600/20 text-purple-400 shrink-0">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">AI Preparation Recommendation</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{matchResult.aiRecommendation}</p>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
