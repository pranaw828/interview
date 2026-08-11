import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Briefcase, PlayCircle, History, CalendarCheck } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/resume', label: 'CV Analysis', icon: FileText },
    { path: '/job-match', label: 'Job Compatibility', icon: Briefcase },
    { path: '/interview/setup', label: 'Start Interview', icon: PlayCircle },
    { path: '/history', label: 'Interview History', icon: History },
    { path: '/preparation-plan', label: 'Preparation Plan', icon: CalendarCheck },
  ];

  return (
    <aside className="w-64 bg-[#0B0F17] border-r border-slate-800/60 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between hidden md:flex">
      <div className="space-y-1">
        <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Menu</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          );
        })}
      </div>

      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800/80 to-blue-950/40 border border-slate-700/50">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          AI Model Active
        </div>
        <p className="text-xs text-slate-300 font-medium">Adaptive Engine v2.4</p>
        <p className="text-[11px] text-slate-400 mt-1">CV-driven dynamic questioning enabled.</p>
      </div>
    </aside>
  );
}
