import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AiAvatar from '../components/AiAvatar';
import axiosClient from '../api/axiosClient';
import { Play, Send, Clock, Volume2, VolumeX, AlertCircle, RefreshCw, CheckCircle2, ArrowRight, ShieldAlert, Mic, MicOff, Camera, CameraOff, Sparkles, MessageSquare } from 'lucide-react';

export default function InterviewSessionPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answerText, setAnswerText] = useState('');
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);

  // Camera & Mic Media State
  const [cameraActive, setCameraActive] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [mediaStream, setMediaStream] = useState(null);

  const videoRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Media Permissions (Camera + Mic)
  const startCameraAndMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setMediaStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
      setMicActive(true);
    } catch (err) {
      console.warn('Camera / Microphone access denied or unavailable', err);
      setCameraActive(false);
      setMicActive(false);
    }
  };

  const stopCameraAndMic = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      setMediaStream(null);
    }
    setCameraActive(false);
    setMicActive(false);
  };

  const toggleCamera = async () => {
    if (cameraActive) {
      if (mediaStream) {
        mediaStream.getVideoTracks().forEach((t) => (t.enabled = !t.enabled));
      }
      setCameraActive(!cameraActive);
    } else {
      await startCameraAndMic();
    }
  };

  const toggleMic = () => {
    if (mediaStream) {
      mediaStream.getAudioTracks().forEach((t) => (t.enabled = !t.enabled));
      setMicActive(!micActive);
    }
  };

  // Initialize Speech Recognition (Voice-to-Text)
  const startVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition API is not supported in this browser. Please try Chrome or Edge.');
      return;
    }

    if (isListeningVoice) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListeningVoice(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListeningVoice(true);
      };

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setAnswerText(transcript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListeningVoice(false);
      };

      recognition.onend = () => {
        setIsListeningVoice(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition', err);
      setIsListeningVoice(false);
    }
  };

  // Fetch Interview State
  const fetchInterviewState = async () => {
    try {
      const res = await axiosClient.get(`/interviews/${id}`);
      setSession(res.data);
      if (res.data.status === 'COMPLETED') {
        navigate(`/interview/${id}/report`);
        return;
      }
      setCurrentQuestion(res.data.currentQuestion);
      if (res.data.currentQuestion && speechEnabled) {
        speakQuestion(res.data.currentQuestion.questionText);
      }
    } catch (err) {
      console.error('Error fetching interview state', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviewState();
    startCameraAndMic();

    return () => {
      stopCameraAndMic();
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [id]);

  // Timer Tick
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const speakQuestion = (text) => {
    if ('speechSynthesis' in window && speechEnabled) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    setSpeechEnabled(!speechEnabled);
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    if (!answerText.trim()) return;

    if (recognitionRef.current && isListeningVoice) {
      recognitionRef.current.stop();
      setIsListeningVoice(false);
    }
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSubmitting(true);

    try {
      const res = await axiosClient.post(`/interviews/${id}/answer`, {
        answerText,
        timeTakenSeconds: timerSeconds,
      });

      setAnswerText('');
      setTimerSeconds(0);
      setSession(res.data);

      if (res.data.status === 'COMPLETED') {
        stopCameraAndMic();
        navigate(`/interview/${id}/report`);
      } else {
        setCurrentQuestion(res.data.currentQuestion);
        if (res.data.currentQuestion && speechEnabled) {
          speakQuestion(res.data.currentQuestion.questionText);
        }
      }
    } catch (err) {
      console.error('Failed to submit answer', err);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center text-slate-100">
        <div className="text-center space-y-3">
          <RefreshCw className="w-10 h-10 text-blue-400 animate-spin mx-auto" />
          <p className="text-sm font-semibold">Initializing AI Video & Audio Interview Room...</p>
        </div>
      </div>
    );
  }

  const progressPercentage = session ? (session.currentQuestionIndex / session.totalQuestions) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#0B0F17] flex flex-col text-slate-100 selection:bg-blue-600">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8 flex flex-col justify-between space-y-6">
        
        {/* Control Header Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl glass-card border border-slate-800 gap-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">
              Target: {session?.targetRole || 'Software Candidate'}
            </span>
            <span className="text-xs text-slate-400">Difficulty: <strong className="text-white">{session?.difficulty}</strong></span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span className="font-mono text-sm font-bold text-slate-200">{formatTimer(timerSeconds)}</span>
            </div>

            <div className="w-36 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
            </div>

            <span className="text-xs font-extrabold text-white">
              Q{session?.currentQuestionIndex} / {session?.totalQuestions}
            </span>

            {/* Media Control Toggles */}
            <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
              <button
                type="button"
                onClick={toggleCamera}
                title={cameraActive ? "Turn Off Camera" : "Turn On Camera"}
                className={`p-2 rounded-xl text-xs flex items-center gap-1 transition-colors ${
                  cameraActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}
              >
                {cameraActive ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={toggleMic}
                title={micActive ? "Mute Microphone" : "Unmute Microphone"}
                className={`p-2 rounded-xl text-xs flex items-center gap-1 transition-colors ${
                  micActive ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}
              >
                {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={toggleSpeech}
                title={speechEnabled ? "Disable AI Audio" : "Enable AI Audio"}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs"
              >
                {speechEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
              </button>
            </div>
          </div>
        </div>

        {/* Video & AI Avatar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* AI Avatar Head */}
          <div className="lg:col-span-1 space-y-4">
            <AiAvatar isThinking={submitting} isSpeaking={isSpeaking} interviewerName="Alex (AI Interviewer)" />

            {/* Candidate Live Webcam Picture-in-Picture */}
            <div className="p-4 rounded-3xl glass-card border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden bg-slate-950">
              <div className="w-full h-36 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 relative flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
                />
                {!cameraActive && (
                  <div className="flex flex-col items-center justify-center text-slate-500">
                    <CameraOff className="w-8 h-8 mb-1" />
                    <span className="text-[10px]">Camera Disconnected</span>
                  </div>
                )}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-semibold text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> Live Feed
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 font-medium">Candidate Webcam Stream</p>
            </div>
          </div>

          {/* Question Box */}
          <div className="lg:col-span-3 p-8 rounded-3xl glass-card border border-blue-500/30 bg-slate-900/60 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
                  Category: {currentQuestion?.category || 'TECHNICAL'}
                </span>
                {currentQuestion?.isFollowUp && (
                  <span className="px-3.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold animate-pulse flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Adaptive Follow-Up Question
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-relaxed">
                "{currentQuestion?.questionText}"
              </h2>
            </div>

            <div className="mt-8 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-4">
              <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-blue-400" /> AI CV-Context Engine</span>
              <span>Speak or type your answer clearly</span>
            </div>
          </div>

        </div>

        {/* Answer Box + Real-time Speech Recognition (Voice-to-Text) */}
        <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4 relative">
          
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              Candidate Answer
            </label>

            {/* Voice-to-Text Button */}
            <button
              type="button"
              onClick={startVoiceRecognition}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
                isListeningVoice
                  ? 'bg-rose-600 text-white animate-pulse border border-rose-500'
                  : 'bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white'
              }`}
            >
              <Mic className="w-4 h-4" />
              {isListeningVoice ? 'Listening... Speak Now (Click to Stop)' : 'Speak Answer (Voice-to-Text)'}
            </button>
          </div>

          <textarea
            rows={5}
            required
            disabled={submitting}
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition-colors resize-none placeholder:text-slate-500"
            placeholder="Click 'Speak Answer' to transcribe your voice live, or type your response here..."
          />

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                stopCameraAndMic();
                navigate('/dashboard');
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors flex items-center gap-1.5"
            >
              <ShieldAlert className="w-4 h-4" /> Exit Session
            </button>

            <button
              type="submit"
              onClick={handleSubmitAnswer}
              disabled={submitting || !answerText.trim()}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-extrabold text-sm hover:from-blue-500 hover:to-purple-500 transition-all shadow-xl shadow-blue-600/30 flex items-center gap-2 disabled:opacity-40"
            >
              {submitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Evaluating Answer & Preparing Follow-Up...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Answer
                </>
              )}
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
