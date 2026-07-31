import React, { useState, useEffect } from "react";
import { AvatarPersona, AvatarState, ChatMessage, TaskItem, ThemeMode, ViewMode, PersonalityTone } from "../types";
import { AvatarDisplay } from "./AvatarDisplay";
import { focusSoundEngine, SoundType } from "../utils/focusSoundEngine";
import {
  Play,
  Pause,
  RotateCcw,
  Edit2,
  Check,
  Plus,
  Send,
  Zap,
  Activity,
  Cpu,
  Clock,
  Sparkles,
  Layers,
  Brain,
  Sliders,
  Settings,
  Bell,
  Search,
  User,
  ExternalLink,
  Minimize2,
  RefreshCw,
  Flame,
  Volume2,
  VolumeX,
  CloudRain,
  Wind,
  Waves,
  Radio,
} from "lucide-react";

interface DashboardProps {
  activeAvatar: AvatarPersona;
  avatarState: AvatarState;
  currentTask: TaskItem;
  onUpdateTask: (title: string, priority?: "High Priority" | "Medium Priority" | "Low Priority") => void;
  chatHistory: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  onTriggerAction: (actionType: "break" | "focus" | "schedule") => void;
  onOpenChooseCompanion: () => void;
  onSwitchViewMode: (mode: ViewMode) => void;
  theme: ThemeMode;
  personalityTone: PersonalityTone;
  onOpenSettings: () => void;
  isLoadingAI?: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  activeAvatar,
  avatarState,
  currentTask,
  onUpdateTask,
  chatHistory,
  onSendMessage,
  onTriggerAction,
  onOpenChooseCompanion,
  onSwitchViewMode,
  theme,
  personalityTone,
  onOpenSettings,
  isLoadingAI = false,
}) => {
  // Focus Pomodoro Timer State
  const [timerSeconds, setTimerSeconds] = useState(1455); // 24:15 default
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isEditingTask, setIsEditingTask] = useState(false);
  const [taskInput, setTaskInput] = useState(currentTask.title);
  const [chatInput, setChatInput] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "skills" | "memory" | "settings">("dashboard");

  // Focus Sound Engine State & Effect
  const [isFocusSoundEnabled, setIsFocusSoundEnabled] = useState(true);
  const [soundType, setSoundType] = useState<SoundType>("rain");
  const [soundVolume, setSoundVolume] = useState<number>(0.5);
  const [isManualPreviewing, setIsManualPreviewing] = useState(false);

  useEffect(() => {
    if (isFocusSoundEnabled && (isTimerRunning || isManualPreviewing)) {
      focusSoundEngine.start(soundType, soundVolume);
    } else {
      focusSoundEngine.stop();
    }
    return () => {
      focusSoundEngine.stop();
    };
  }, [isFocusSoundEnabled, isTimerRunning, isManualPreviewing, soundType]);

  useEffect(() => {
    focusSoundEngine.setVolume(soundVolume);
  }, [soundVolume]);

  // Pomodoro Countdown Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleTaskSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskInput.trim()) {
      onUpdateTask(taskInput.trim());
      setIsEditingTask(false);
    }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isLoadingAI) return;
    const msg = chatInput;
    setChatInput("");
    await onSendMessage(msg);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-in fade-in duration-500">
      
      {/* Top Banner & Quick Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-[32px] backdrop-blur-2xl bg-white/80 dark:bg-white/10 border border-slate-200/80 dark:border-white/20 shadow-xl dark:shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="relative">
            {activeAvatar.id === "eve-mini" ? (
              <AvatarDisplay eyeState={avatarState.eyeState} size="sm" actionTag="" />
            ) : (
              <img
                src={activeAvatar.image}
                alt={activeAvatar.name}
                className="w-14 h-14 rounded-full border-2 border-indigo-500/60 dark:border-cyan-400/60 object-cover shadow-[0_0_15px_rgba(99,102,241,0.3)] dark:shadow-[0_0_15px_rgba(34,211,238,0.3)]"
              />
            )}
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 dark:bg-cyan-400 border-2 border-white dark:border-slate-900 shadow-md" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {activeAvatar.name}
              </h1>
              <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.15em] bg-indigo-100 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-400/30">
                ACTIVE COMPANION
              </span>
              <button
                onClick={onOpenSettings}
                className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.15em] bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-400/30 hover:scale-105 transition-transform flex items-center gap-1"
                title="Click to toggle AI Personality Tone"
              >
                <Settings className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                <span>Tone: {personalityTone}</span>
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300/80 mt-1 font-light">
              {activeAvatar.role} • {activeAvatar.personalityStyle}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end flex-wrap">
          <button
            onClick={onOpenSettings}
            className="px-4 py-2.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 hover:bg-indigo-100 dark:hover:bg-cyan-500/30 border border-indigo-200 dark:border-cyan-400/30 backdrop-blur-md transition-all flex items-center gap-2 shadow-sm"
          >
            <Settings className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
            <span>Tone Settings</span>
          </button>

          <button
            onClick={onOpenChooseCompanion}
            className="px-4 py-2.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/20 border border-slate-200 dark:border-white/15 backdrop-blur-md transition-all flex items-center gap-2 shadow-sm"
          >
            <Sliders className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
            <span>Switch Persona</span>
          </button>

          <button
            onClick={() => onSwitchViewMode("mini-overlay")}
            className="px-4 py-2.5 rounded-full text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 shadow-lg shadow-indigo-500/20 dark:shadow-cyan-500/20 transition-all flex items-center gap-2 active:scale-95"
          >
            <Minimize2 className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Mini Overlay Mode</span>
          </button>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols wide on Desktop) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Current Task Card */}
          <div className="p-6 rounded-[32px] backdrop-blur-2xl bg-white/80 dark:bg-white/10 border border-slate-200/80 dark:border-white/20 shadow-xl dark:shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-700 dark:text-cyan-300 uppercase tracking-[0.2em]">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                <span>Current Focus Task</span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-400/30">
                {currentTask.priority}
              </span>
            </div>

            {isEditingTask ? (
              <form onSubmit={handleTaskSave} className="flex gap-2">
                <input
                  type="text"
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900/80 border border-indigo-300 dark:border-cyan-400/50 focus:outline-none text-sm font-semibold text-slate-900 dark:text-white"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 rounded-2xl text-xs font-semibold flex items-center gap-1 shadow-lg shadow-indigo-500/20 dark:shadow-cyan-500/20"
                >
                  <Check className="w-4 h-4" /> Save
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between group">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {currentTask.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-mono">
                    PROJECT: <span className="text-indigo-600 dark:text-cyan-300 font-semibold">{currentTask.project}</span>
                  </p>
                </div>
                <button
                  onClick={() => {
                    setTaskInput(currentTask.title);
                    setIsEditingTask(true);
                  }}
                  className="p-2.5 rounded-2xl bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 border border-slate-200 dark:border-white/15 transition-colors"
                  title="Edit Current Task"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Focus Session Pomodoro Timer Card & Mood Widget Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Focus Session Pomodoro Timer */}
            <div className="p-6 rounded-[32px] backdrop-blur-2xl bg-white/80 dark:bg-white/10 border border-slate-200/80 dark:border-white/20 shadow-xl dark:shadow-2xl flex flex-col items-center justify-between text-center relative">
              <div className="w-full flex justify-between items-center mb-2">
                <span className="text-xs font-mono font-bold text-indigo-700 dark:text-cyan-300 uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Focus Session
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-100 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-400/30">
                  {isTimerRunning ? "ACTIVE" : "PAUSED"}
                </span>
              </div>

              {/* Timer Display */}
              <div className="my-4 relative flex items-center justify-center">
                {/* Timer Circle */}
                <svg className="w-36 h-36 transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    className="text-slate-200 dark:text-white/10"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    className="text-indigo-600 dark:text-cyan-400 transition-all duration-1000 shadow-md dark:shadow-[0_0_15px_#22d3ee]"
                    strokeWidth="8"
                    strokeDasharray={389}
                    strokeDashoffset={389 - (389 * timerSeconds) / 1500}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-mono font-bold text-slate-900 dark:text-white dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                    {formatTimer(timerSeconds)}
                  </span>
                  <span className="text-[10px] text-indigo-600 dark:text-cyan-300 font-mono uppercase tracking-[0.2em] mt-0.5">Pomodoro</span>
                </div>
              </div>

              {/* Timer Controls */}
              <div className="flex items-center gap-3 mb-4">
                <button
                  onClick={() => {
                    setIsTimerRunning(!isTimerRunning);
                    if (!isTimerRunning) onTriggerAction("focus");
                  }}
                  className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 font-semibold text-xs flex items-center gap-1.5 shadow-lg shadow-indigo-500/20 dark:shadow-cyan-500/20 transition-all active:scale-95"
                >
                  {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isTimerRunning ? "Pause Focus" : "Start Focus"}</span>
                </button>
                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(1500); // reset to 25 mins
                  }}
                  className="p-2.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 transition-colors"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Focus Sound Control Bar */}
              <div className="w-full pt-3 border-t border-slate-200/80 dark:border-white/10 mt-1">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsFocusSoundEnabled(!isFocusSoundEnabled)}
                      className={`p-1.5 rounded-xl border transition-all ${
                        isFocusSoundEnabled
                          ? "bg-indigo-600 text-white dark:bg-cyan-500 dark:text-slate-950 border-indigo-500 dark:border-cyan-400 shadow-sm"
                          : "bg-slate-100 dark:bg-white/5 text-slate-400 border-slate-200 dark:border-white/10"
                      }`}
                      title={isFocusSoundEnabled ? "Focus Sound Enabled" : "Focus Sound Muted"}
                    >
                      {isFocusSoundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                    </button>
                    <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      Focus Sound
                      {isFocusSoundEnabled && (isTimerRunning || isManualPreviewing) && (
                        <span className="flex items-center gap-0.5 ml-1">
                          <span className="w-1 h-2.5 bg-indigo-500 dark:bg-cyan-400 rounded-full animate-pulse" />
                          <span className="w-1 h-3.5 bg-indigo-600 dark:bg-cyan-300 rounded-full animate-bounce delay-100" />
                          <span className="w-1 h-2 bg-indigo-500 dark:bg-cyan-400 rounded-full animate-pulse delay-200" />
                        </span>
                      )}
                    </span>
                  </div>

                  {/* Manual Sound Preview Button */}
                  <button
                    onClick={() => setIsManualPreviewing(!isManualPreviewing)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase transition-all ${
                      isManualPreviewing
                        ? "bg-emerald-500 text-white shadow-sm animate-pulse"
                        : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20 border border-slate-200 dark:border-white/10"
                    }`}
                    title="Test audio sound independent of timer"
                  >
                    {isManualPreviewing ? "Playing Preview" : "Test Sound"}
                  </button>
                </div>

                {/* Sound Type Presets */}
                <div className="grid grid-cols-4 gap-1.5 mb-2.5">
                  {[
                    { id: "rain", label: "Rain", icon: <CloudRain className="w-3 h-3" /> },
                    { id: "pink", label: "Pink", icon: <Radio className="w-3 h-3" /> },
                    { id: "brown", label: "Brown", icon: <Waves className="w-3 h-3" /> },
                    { id: "wind", label: "Wind", icon: <Wind className="w-3 h-3" /> },
                  ].map((preset) => {
                    const isSelected = soundType === preset.id;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => {
                          setSoundType(preset.id as SoundType);
                          if (!isFocusSoundEnabled) setIsFocusSoundEnabled(true);
                        }}
                        className={`py-1.5 px-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 transition-all ${
                          isSelected
                            ? "bg-indigo-100 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-300 dark:border-cyan-400/40 shadow-xs"
                            : "bg-slate-100/60 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-white/10 border border-slate-200/60 dark:border-white/10"
                        }`}
                      >
                        {preset.icon}
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Volume Control Slider */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 w-8">
                    Vol {Math.round(soundVolume * 100)}%
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={soundVolume}
                    onChange={(e) => setSoundVolume(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-cyan-400"
                  />
                </div>
              </div>
            </div>

            {/* Mood & Energy Status Widget */}
            <div className="p-6 rounded-[32px] backdrop-blur-2xl bg-white/80 dark:bg-white/10 border border-slate-200/80 dark:border-white/20 shadow-xl dark:shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono font-bold text-indigo-700 dark:text-cyan-300 uppercase tracking-[0.2em] flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Mood & Energy
                  </span>
                  <span className="text-xs font-mono font-bold text-indigo-700 dark:text-cyan-300">
                    75% Focused
                  </span>
                </div>

                {/* Energy Bar */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                    <span>Workload Stress Level</span>
                    <span className="font-mono font-semibold text-indigo-600 dark:text-cyan-300">Optimal</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden p-0.5 border border-slate-300/50 dark:border-white/10">
                    <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 dark:from-cyan-400 dark:via-indigo-400 dark:to-indigo-600 rounded-full w-[75%] transition-all duration-500 shadow-md dark:shadow-[0_0_10px_#22d3ee]" />
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300/80 leading-relaxed font-light">
                  Companion avatar is adjusting posture and lighting to maintain peak flow state.
                </p>
              </div>

              {/* Quick Mode Triggers */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                <button
                  onClick={() => onTriggerAction("break")}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
                >
                  ☕ Stretch Break
                </button>
                <button
                  onClick={() => onTriggerAction("focus")}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-500/10 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-400/30 hover:bg-indigo-500/20 transition-colors"
                >
                  ⚡ Deep Work
                </button>
              </div>
            </div>
          </div>

          {/* Mini Stats Bar (AI Load & Latency) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 shadow-lg flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 dark:bg-cyan-500/20 text-indigo-600 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-500/30">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold text-indigo-700 dark:text-cyan-300 uppercase tracking-wider">AI Engine Load</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">12% • Gemini Flash</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 shadow-lg flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold text-indigo-700 dark:text-cyan-300 uppercase tracking-wider">Response Latency</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">42ms • Ultra-Low</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive AI Companion Chat */}
        <div className="p-6 rounded-[32px] backdrop-blur-2xl bg-white/80 dark:bg-white/10 border border-slate-200/80 dark:border-white/20 shadow-xl dark:shadow-2xl flex flex-col justify-between h-[600px]">
          <div>
            <div className="flex justify-between items-center pb-3 border-b border-slate-200/80 dark:border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">Companion Chat</span>
              </div>
              <span className="text-[10px] font-mono text-indigo-700 dark:text-cyan-300 bg-indigo-100 dark:bg-cyan-500/20 border border-indigo-200 dark:border-cyan-400/30 px-2 py-0.5 rounded-md uppercase tracking-wider">
                {avatarState.eyeState}
              </span>
            </div>

            {/* Conversation Stream */}
            <div className="space-y-3 overflow-y-auto max-h-[420px] pr-2">
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col text-xs p-3.5 rounded-2xl backdrop-blur-md ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white dark:bg-cyan-500/20 dark:text-white border border-indigo-500 dark:border-cyan-400/30 ml-8 self-end shadow-md"
                      : "bg-slate-100 text-slate-800 border border-slate-200 dark:bg-white/10 dark:text-slate-100 mr-8 dark:border-white/15 shadow-sm"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1 text-[10px] font-mono text-indigo-200 dark:text-cyan-300/80">
                    <span className="font-bold">{msg.role === "user" ? "You" : activeAvatar.name}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="leading-relaxed font-light">{msg.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Message Input Box */}
          <form onSubmit={handleChatSubmit} className="relative mt-4">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={`Message ${activeAvatar.name}...`}
              disabled={isLoadingAI}
              className="w-full px-5 py-3 rounded-full bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-400/50 pr-12 shadow-inner font-light backdrop-blur-md"
            />
            <button
              type="submit"
              disabled={isLoadingAI || !chatInput.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 disabled:opacity-40 transition-all shadow-md shadow-indigo-500/20 dark:shadow-cyan-500/20"
            >
              {isLoadingAI ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 stroke-[2.5]" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
