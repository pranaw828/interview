import React from 'react';
import { Bot, ShieldCheck, Sparkles, Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#070A10] border-t border-slate-800/80 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-lg text-white">AI Mock Interview</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Enterprise AI SaaS platform simulating realistic, CV-aware mock interviews with dynamic follow-ups, multi-criteria evaluation, and customized study roadmaps.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Core Modules</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="/resume" className="hover:text-blue-400 transition-colors">CV Analysis Engine</a></li>
            <li><a href="/job-match" className="hover:text-blue-400 transition-colors">Job Compatibility Matcher</a></li>
            <li><a href="/interview/setup" className="hover:text-blue-400 transition-colors">Adaptive AI Interviewer</a></li>
            <li><a href="/preparation-plan" className="hover:text-blue-400 transition-colors">7-Day Study Plan</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Technology Stack</h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2"><Code className="w-3.5 h-3.5 text-blue-400" /> Java 17 & Spring Boot 3</li>
            <li className="flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-indigo-400" /> Spring Security & JWT</li>
            <li className="flex items-center gap-2"><Sparkles className="w-3.5 h-3.5 text-purple-400" /> React 18 & Tailwind CSS</li>
            <li className="flex items-center gap-2"><Bot className="w-3.5 h-3.5 text-emerald-400" /> Pluggable LLM AI Layer</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Platform Security</h4>
          <p className="text-xs leading-relaxed text-slate-400">
            End-to-end encrypted session evaluation with real-time speech recognition, live camera proctoring feed, and privacy-first candidate analysis.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 AI Mock Interview Platform. All rights reserved.</p>
        <p>Powered by Spring Boot & React.</p>
      </div>
    </footer>
  );
}
