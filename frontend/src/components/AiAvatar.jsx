import React from 'react';
import { Bot, Volume2, Sparkles } from 'lucide-react';

export default function AiAvatar({ isThinking = false, isSpeaking = false, interviewerName = "AI Interviewer (Alex)" }) {
  return (
    <div className="flex flex-col items-center justify-center p-6 glass-card rounded-3xl relative overflow-hidden border border-blue-500/20 shadow-xl">
      {/* Background glow */}
      <div className={`absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-purple-600/10 to-pink-600/10 transition-opacity ${isThinking ? 'opacity-100 animate-pulse' : 'opacity-60'}`} />

      {/* Avatar Circle Container */}
      <div className="relative mb-4">
        {/* Animated outer ring */}
        <div className={`absolute -inset-3 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-75 blur-md transition-all ${isSpeaking ? 'animate-ping' : isThinking ? 'animate-spin' : 'opacity-40'}`} />
        
        {/* Main Avatar Head */}
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 border-2 border-blue-400/50 flex items-center justify-center shadow-2xl">
          <Bot className={`w-12 h-12 text-blue-400 transition-transform ${isSpeaking ? 'scale-110' : ''}`} />

          {/* Sound waves overlay when speaking */}
          {isSpeaking && (
            <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/40 rounded-full">
              <span className="w-1 h-4 bg-blue-400 rounded-full animate-bounce delay-75"></span>
              <span className="w-1 h-7 bg-indigo-400 rounded-full animate-bounce delay-150"></span>
              <span className="w-1 h-5 bg-purple-400 rounded-full animate-bounce delay-200"></span>
            </div>
          )}
        </div>

        {/* Status Indicator */}
        <div className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 flex items-center gap-1 shadow-md">
          {isThinking ? (
            <>
              <Sparkles className="w-3 h-3 text-amber-400 animate-spin" />
              <span className="text-[10px] font-semibold text-amber-400">Thinking...</span>
            </>
          ) : isSpeaking ? (
            <>
              <Volume2 className="w-3 h-3 text-emerald-400 animate-pulse" />
              <span className="text-[10px] font-semibold text-emerald-400">Speaking</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              <span className="text-[10px] font-semibold text-blue-300">Listening</span>
            </>
          )}
        </div>
      </div>

      {/* Name Tag */}
      <h4 className="font-bold text-slate-100 text-sm">{interviewerName}</h4>
      <p className="text-xs text-slate-400 mt-0.5">Senior Technical Interviewer</p>
    </div>
  );
}
