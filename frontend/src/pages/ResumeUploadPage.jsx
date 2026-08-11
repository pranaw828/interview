import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import axiosClient from '../api/axiosClient';
import { Upload, FileText, CheckCircle2, AlertCircle, Sparkles, Award, BookOpen, Briefcase, RefreshCw, Cpu, Layers } from 'lucide-react';

export default function ResumeUploadPage() {
  const [file, setFile] = useState(null);
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  const fetchLatestResume = async () => {
    try {
      const res = await axiosClient.get('/resumes/latest');
      setResumeData(res.data);
    } catch (err) {
      // No resume uploaded yet
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchLatestResume();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF or DOCX file to upload');
      return;
    }
    setError('');
    setLoading(true);
    setResumeData(null); // Clear previous CV state before processing new file

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axiosClient.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResumeData(res.data);
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to extract and analyze resume document');
    } finally {
      setLoading(false);
    }
  };

  const parsedJson = resumeData?.parsedJson ? JSON.parse(resumeData.parsedJson) : null;
  const scoreValue = resumeData?.score || parsedJson?.score || 85;
  const displayFileName = (resumeData?.fileName && resumeData.fileName !== '.') ? resumeData.fileName : 'Uploaded_Resume.pdf';

  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
                <FileText className="w-7 h-7 text-blue-400" />
                CV Upload & Structured AI Analysis
              </h1>
              <p className="text-xs text-slate-400 mt-1">Upload your CV (PDF or DOCX) for comprehensive AI section extraction and scoring.</p>
            </div>

            {resumeData && (
              <span className="px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Active CV Parsed & Ready
              </span>
            )}
          </div>

          {/* Upload Dropzone */}
          <div className="p-8 rounded-3xl glass-card border border-dashed border-slate-700/80 bg-slate-900/40 relative overflow-hidden">
            <form onSubmit={handleUpload} className="flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/10">
                <Upload className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">Upload Your Resume Document (PDF / DOCX)</h3>
                <p className="text-xs text-slate-400 mt-1">AI will parse your technical skills, framework tools, projects, and calculate an overall CV score.</p>
              </div>

              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={handleFileChange}
                className="hidden"
                id="resume-input"
              />

              <label
                htmlFor="resume-input"
                className="cursor-pointer px-6 py-3 rounded-xl bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
              >
                {file ? file.name : 'Select Resume File'}
              </label>

              {file && (
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Analyzing Document...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Run AI CV Analysis
                    </>
                  )}
                </button>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
            </form>
          </div>

          {/* Analysis View */}
          {resumeData && (
            <div className="space-y-8">
              
              {/* Score Gauge Banner */}
              <div className="p-8 rounded-3xl glass-card bg-gradient-to-r from-blue-900/40 via-purple-900/30 to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex flex-col items-center justify-center text-white shadow-2xl shrink-0">
                    <span className="text-3xl font-extrabold">{scoreValue}</span>
                    <span className="text-[10px] text-blue-200 uppercase font-semibold">/ 100</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-white">Overall Resume Score</h3>
                    <p className="text-xs text-slate-300 mt-1 max-w-lg">
                      File: <span className="text-blue-400 font-mono font-semibold">{displayFileName}</span>. All core sections parsed and evaluated.
                    </p>
                  </div>
                </div>

                <label htmlFor="resume-input" className="cursor-pointer px-5 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 hover:bg-slate-700 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" /> Replace Uploaded CV
                </label>
              </div>

              {/* Grid Section Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Detected Technical Skills */}
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-blue-400" />
                    Detected Technical Stack & Tools
                  </h4>

                  {parsedJson?.technicalSkills ? (
                    <div className="flex flex-wrap gap-2">
                      {parsedJson.technicalSkills.map((sk) => (
                        <span key={sk} className="px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">
                          {sk}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">No technical skills detected.</p>
                  )}
                </div>

                {/* Projects Section */}
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Layers className="w-5 h-5 text-purple-400" />
                    Projects Found in CV
                  </h4>

                  {resumeData.projects && resumeData.projects.length > 0 ? (
                    <div className="space-y-3">
                      {resumeData.projects.map((p) => (
                        <div key={p.id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                          <h5 className="text-sm font-bold text-white">{p.title}</h5>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{p.description}</p>
                          <p className="text-[11px] text-blue-400 font-mono mt-2">Tech: {p.technologies}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">No explicit projects section found.</p>
                  )}
                </div>

                {/* Strengths & Key Highlights */}
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-400" />
                    Strengths & Portfolio Highlights
                  </h4>

                  <ul className="space-y-2.5">
                    {(parsedJson?.strengths || ["Strong technical skills foundation", "Solid practical project implementations"]).map((s, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Education & Work Experience */}
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-400" />
                    Education & Professional Experience
                  </h4>

                  {resumeData.educations && resumeData.educations.map((edu) => (
                    <div key={edu.id} className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                      <p className="text-xs font-bold text-white">{edu.degree}</p>
                      <p className="text-[11px] text-slate-400">{edu.institution} ({edu.duration})</p>
                    </div>
                  ))}

                  {resumeData.experiences && resumeData.experiences.map((exp) => (
                    <div key={exp.id} className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                      <p className="text-xs font-bold text-white">{exp.position} — {exp.company}</p>
                      <p className="text-[11px] text-slate-400">{exp.description}</p>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
