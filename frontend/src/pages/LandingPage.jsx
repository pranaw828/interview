import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Bot, Sparkles, Target, Award, ArrowRight, CheckCircle2, ShieldCheck, Zap, BarChart3 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100 selection:bg-blue-600">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-8 animate-pulse">
            <Sparkles className="w-4 h-4" /> Next-Gen AI Technical Interview Simulation
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Practice Smarter. <br />
            <span className="gradient-text">Interview Better.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            An AI-powered personalized mock interview platform that understands your resume, target job role, and skills to simulate realistic, adaptive technical interviews.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-base hover:from-blue-500 hover:to-indigo-500 transition-all shadow-xl shadow-blue-600/25 flex items-center justify-center gap-3 group"
            >
              Start Free Interview
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/resume"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 border border-slate-700/80 text-slate-200 font-semibold text-base hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              Analyze My Resume
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl glass-card border border-slate-800">
              <p className="text-2xl font-extrabold text-white">98%</p>
              <p className="text-xs text-slate-400 mt-1">CV Analysis Accuracy</p>
            </div>
            <div className="p-4 rounded-2xl glass-card border border-slate-800">
              <p className="text-2xl font-extrabold text-blue-400">Adaptive</p>
              <p className="text-xs text-slate-400 mt-1">Real-time Follow-ups</p>
            </div>
            <div className="p-4 rounded-2xl glass-card border border-slate-800">
              <p className="text-2xl font-extrabold text-purple-400">4-Criteria</p>
              <p className="text-xs text-slate-400 mt-1">AI Answer Evaluation</p>
            </div>
            <div className="p-4 rounded-2xl glass-card border border-slate-800">
              <p className="text-2xl font-extrabold text-emerald-400">7-Day</p>
              <p className="text-xs text-slate-400 mt-1">Personalized Plan</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-white">How It Works</h2>
            <p className="text-slate-400 text-sm mt-2">Four simple steps to master your software engineering interviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl glass-card border border-slate-800 relative">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold mb-4">1</div>
              <h3 className="font-bold text-white text-base">Upload Resume</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">PDF or DOCX. AI parses your technical skills, projects, education, and experience.</p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-800 relative">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold mb-4">2</div>
              <h3 className="font-bold text-white text-base">Select Target Role</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">Enter target role (e.g. Java Backend) & optional Job Description for instant skill gap matching.</p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-800 relative">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold mb-4">3</div>
              <h3 className="font-bold text-white text-base">AI Live Interview</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">AI asks dynamic questions & adaptive follow-ups based on your exact answers and CV.</p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-800 relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold mb-4">4</div>
              <h3 className="font-bold text-white text-base">Get Report & Plan</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">Receive visual radar analytics, candidate scores, and a 7-day preparation roadmap.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-white">Built for Computer Science Professionals</h2>
            <p className="text-slate-400 text-sm mt-2">Comprehensive features engineered for B.Tech students & job seekers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl glass-card glass-card-hover border border-slate-800">
              <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 w-fit mb-6">
                <Bot className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">AI CV Analysis</h3>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                Extracts languages, frameworks, databases, projects, and certifications. Gives an instant resume score with detected strengths and missing keywords.
              </p>
            </div>

            <div className="p-8 rounded-3xl glass-card glass-card-hover border border-slate-800">
              <div className="p-3 rounded-2xl bg-purple-600/20 text-purple-400 w-fit mb-6">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Adaptive Follow-ups</h3>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                Just like a real technical interviewer, the AI challenges your responses, asks for architectural deep-dives, and tests scalability trade-offs.
              </p>
            </div>

            <div className="p-8 rounded-3xl glass-card glass-card-hover border border-slate-800">
              <div className="p-3 rounded-2xl bg-emerald-600/20 text-emerald-400 w-fit mb-6">
                <BarChart3 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Multi-Dimensional Scoring</h3>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                Evaluates Technical Knowledge, Communication, Problem Solving, Project Knowledge, and Role Readiness with full visual charts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
