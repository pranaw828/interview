import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import axiosClient from '../api/axiosClient';
import { Award, CheckCircle2, AlertTriangle, Lightbulb, BookOpen, ArrowRight, RefreshCw, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function InterviewReportPage() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await axiosClient.get(`/interviews/${id}/report`);
        setReport(res.data);
      } catch (err) {
        console.error('Failed to fetch interview report', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center text-slate-100">
        <div className="text-center space-y-3">
          <RefreshCw className="w-10 h-10 text-purple-400 animate-spin mx-auto" />
          <p className="text-sm font-semibold">Generating Performance Analytics & Visual Report...</p>
        </div>
      </div>
    );
  }

  // Parse JSON strings safely
  let strengths = [];
  let weaknesses = [];
  let recommended = [];

  try {
    if (report?.strengthsJson) strengths = JSON.parse(report.strengthsJson);
  } catch (e) {}

  try {
    if (report?.weaknessesJson) weaknesses = JSON.parse(report.weaknessesJson);
  } catch (e) {}

  try {
    if (report?.recommendedTopicsJson) recommended = JSON.parse(report.recommendedTopicsJson);
  } catch (e) {}

  const overallScoreVal = report?.overallScore != null ? report.overallScore : 50.0;
  const techScore = report?.technicalKnowledgeScore != null ? report.technicalKnowledgeScore : 50.0;
  const commScore = report?.communicationScore != null ? report.communicationScore : 50.0;
  const probScore = report?.problemSolvingScore != null ? report.problemSolvingScore : 50.0;
  const projScore = report?.projectKnowledgeScore != null ? report.projectKnowledgeScore : 50.0;
  const hrScore = report?.hrBehavioralScore != null ? report.hrBehavioralScore : 50.0;
  const roleScore = report?.roleReadinessScore != null ? report.roleReadinessScore : 50.0;

  // Dynamic Performance Badge calculation
  const getPerformanceBadge = (score) => {
    if (score >= 90) {
      return { label: "Performance Level: Exceptional Candidate", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" };
    } else if (score >= 75) {
      return { label: "Performance Level: Strong Candidate", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" };
    } else if (score >= 60) {
      return { label: "Performance Level: Competent Candidate", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" };
    } else if (score >= 40) {
      return { label: "Performance Level: Developing Candidate", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" };
    } else {
      return { label: "Performance Level: Needs Foundational Preparation", color: "bg-rose-500/10 text-rose-400 border-rose-500/20" };
    }
  };

  const badgeInfo = getPerformanceBadge(overallScoreVal);

  if (!strengths || strengths.length === 0) {
    if (overallScoreVal < 40) {
      strengths = ["Attempted interview under timed conditions", "Showed motivation for target position"];
    } else {
      strengths = ["Solid core understanding of domain fundamentals", "Clear technical communication during interview"];
    }
  }

  if (!weaknesses || weaknesses.length === 0) {
    if (overallScoreVal < 40) {
      weaknesses = ["Responses lacked expected technical depth and accuracy", "Need foundational review of core concepts"];
    } else {
      weaknesses = ["System design and high-concurrency scaling trade-offs", "Advanced error handling and automated testing"];
    }
  }

  const radarData = [
    { subject: 'Technical', score: techScore },
    { subject: 'Communication', score: commScore },
    { subject: 'Problem Solving', score: probScore },
    { subject: 'Project', score: projScore },
    { subject: 'Behavioral', score: hrScore },
    { subject: 'Role Readiness', score: roleScore },
  ];

  const aiFeedbackText = report?.aiFeedback || "Evaluation complete. Review your category scores and recommended topics below to prepare for future interviews.";

  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100 selection:bg-blue-600">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
                <Award className="w-7 h-7 text-emerald-400" />
                Comprehensive Performance Evaluation Report
              </h1>
              <p className="text-xs text-slate-400 mt-1">Multi-criteria AI assessment, score breakdown, and recommended study roadmap.</p>
            </div>

            <Link
              to="/preparation-plan"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
            >
              View 7-Day Study Plan <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Top Score Banner with DYNAMIC Badge */}
          <div className="p-8 rounded-3xl glass-card bg-gradient-to-r from-emerald-900/30 via-blue-900/20 to-slate-900 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex flex-col items-center justify-center text-white shadow-2xl shrink-0">
                <span className="text-4xl font-extrabold">{overallScoreVal}</span>
                <span className="text-[10px] text-emerald-100 uppercase font-semibold">Overall / 100</span>
              </div>

              <div className="space-y-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeInfo.color}`}>
                  {badgeInfo.label}
                </span>
                <h2 className="text-2xl font-extrabold text-white">Interview Complete</h2>
                <p className="text-xs text-slate-300">Generated on {report?.generatedAt ? new Date(report.generatedAt).toLocaleDateString() : new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Visual Radar Analytics Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            <div className="p-6 rounded-3xl glass-card border border-slate-800 flex flex-col items-center justify-center">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-indigo-400" />
                Multi-Dimensional Skill Radar
              </h3>

              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#1F2937" />
                    <PolarAngleAxis dataKey="subject" stroke="#9CA3AF" fontSize={11} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#4B5563" />
                    <Radar name="Score" dataKey="score" stroke="#10B981" fill="#10B981" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Score Breakdown Metrics */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white mb-4">Competency Score Breakdown</h3>

              <div className="space-y-4 text-xs font-semibold">
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Technical Knowledge</span>
                    <span>{techScore}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${techScore}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Communication & Clarity</span>
                    <span>{commScore}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${commScore}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Problem Solving & Logic</span>
                    <span>{probScore}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${probScore}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Project Architecture Knowledge</span>
                    <span>{projScore}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${projScore}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Role Readiness</span>
                    <span>{roleScore}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${roleScore}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Strengths & Areas for Improvement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Key Candidate Strengths
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Areas for Improvement
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {weaknesses.map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Comprehensive Feedback */}
          <div className="p-6 rounded-3xl glass-card bg-slate-900/90 border border-blue-500/30 flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">AI Comprehensive Feedback</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{aiFeedbackText}</p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
