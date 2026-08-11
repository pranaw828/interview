import React from 'react';

export default function ScoreCard({ title, value, unit = "%", icon: Icon, trend, color = "blue", subtitle }) {
  const colorMap = {
    blue: "from-blue-600/20 to-blue-900/10 border-blue-500/30 text-blue-400",
    purple: "from-purple-600/20 to-purple-900/10 border-purple-500/30 text-purple-400",
    emerald: "from-emerald-600/20 to-emerald-900/10 border-emerald-500/30 text-emerald-400",
    amber: "from-amber-600/20 to-amber-900/10 border-amber-500/30 text-amber-400",
  };

  return (
    <div className={`p-5 rounded-2xl glass-card bg-gradient-to-br ${colorMap[color]} border shadow-xl flex items-center justify-between`}>
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</p>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-extrabold text-white tracking-tight">{value}</span>
          {unit && <span className="text-sm font-semibold text-slate-400">{unit}</span>}
        </div>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>
      {Icon && (
        <div className={`p-3 rounded-xl bg-slate-900/80 border border-slate-700/60 text-white shadow-inner`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}
