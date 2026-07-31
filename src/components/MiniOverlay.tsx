import React, { useState, useEffect, useRef } from "react";
import { AvatarPersona, AvatarState, ChatMessage, TaskItem, ThemeMode, PersonalityTone } from "../types";
import { AvatarDisplay } from "./AvatarDisplay";
import { Coffee, Zap, Calendar, Send, Maximize2, MessageSquare, X, RefreshCw, Volume2, Sparkles, Settings, Mic, MicOff, VolumeX } from "lucide-react";

interface MiniOverlayProps {
  activeAvatar: AvatarPersona;
  avatarState: AvatarState;
  currentTask: TaskItem;
  chatHistory: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  onTriggerAction: (actionType: "break" | "focus" | "schedule") => void;
  onOpenDashboard: () => void;
  theme: ThemeMode;
  personalityTone?: PersonalityTone;
  onOpenSettings?: () => void;
  isLoadingAI?: boolean;
}

export const MiniOverlay: React.FC<MiniOverlayProps> = ({
  activeAvatar,
  avatarState,
  currentTask,
  chatHistory,
  onSendMessage,
  onTriggerAction,
  onOpenDashboard,
  theme,
  personalityTone = "Witty",
  onOpenSettings,
  isLoadingAI = false,
}) => {
  const [inputText, setInputText] = useState("");
  const [isChatExpanded, setIsChatExpanded] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // Voice Speaking Mode State
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [isTtsEnabled, setIsTtsEnabled] = useState(true);
  const [isSpeakingTts, setIsSpeakingTts] = useState(false);
  const recognitionRef = useRef<any>(null);

  const latestMessage = chatHistory[chatHistory.length - 1];

  // Auto Speak Assistant Response if TTS enabled
  useEffect(() => {
    if (latestMessage && latestMessage.role === "assistant" && isTtsEnabled) {
      speakText(latestMessage.text);
    }
  }, [latestMessage]);

  const speakText = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/\[.*?\]/g, "").trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.1;

    utterance.onstart = () => setIsSpeakingTts(true);
    utterance.onend = () => setIsSpeakingTts(false);
    utterance.onerror = () => setIsSpeakingTts(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const startListening = () => {
    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      showFeedback("Voice Recognition not supported in this browser");
      return;
    }

    try {
      window.speechSynthesis?.cancel(); // Stop TTS if talking
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsListening(true);
        setLiveTranscript("");
        showFeedback("Listening... Speak now!");
      };

      recognition.onresult = (event: any) => {
        let current = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          current += event.results[i][0].transcript;
        }
        setLiveTranscript(current);
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech error:", event.error);
        setIsListening(false);
        showFeedback(event.error === "not-allowed" ? "Microphone access denied" : "Voice input error");
      };

      recognition.onend = () => {
        setIsListening(false);
        setLiveTranscript((prev) => {
          if (prev.trim()) {
            onSendMessage(prev.trim());
            showFeedback(`Processed voice: "${prev.trim()}"`);
          }
          return "";
        });
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Speech recognition start failed", err);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Safe catch
      }
    }
    setIsListening(false);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoadingAI) return;
    const msg = inputText;
    setInputText("");
    await onSendMessage(msg);
    showFeedback("Command acknowledged");
  };

  const showFeedback = (text: string) => {
    setFeedbackMsg(text);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleQuickAction = (action: "break" | "focus" | "schedule") => {
    onTriggerAction(action);
    if (action === "break") showFeedback("Resting mode activated... ☕");
    if (action === "focus") showFeedback("Focus Mode initialized ⚡");
    if (action === "schedule") showFeedback("Checking task schedule...");
  };

  return (
    <div className="relative w-full min-h-[85vh] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
      {/* Background Ambience Radial Gradient */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-60 bg-[radial-gradient(circle_at_0%_0%,#f1f5f9_0%,#c7d2fe_100%)] dark:bg-[radial-gradient(circle_at_0%_0%,#0f172a_0%,#1e1b4b_100%)] transition-colors duration-700" />

      {/* Main Floating Glass Container */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-lg w-full transition-all duration-500">
        
        {/* Top Control Header for Overlay with mac-style indicator dots */}
        <div className="w-full flex justify-between items-center mb-8 px-6 py-3 rounded-full backdrop-blur-xl bg-white/80 dark:bg-white/10 border border-slate-200/80 dark:border-white/20 shadow-xl dark:shadow-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-red-400/90 shadow-[0_0_8px_rgba(248,113,113,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400/90 shadow-[0_0_8px_rgba(251,191,36,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-400/90 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
            <span className="ml-2 text-indigo-700 dark:text-cyan-300 text-xs font-mono font-medium tracking-[0.2em] uppercase">
              MINI-COMPANION v1.5
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onOpenSettings && (
              <button
                onClick={onOpenSettings}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-400/30 hover:bg-indigo-100 dark:hover:bg-cyan-500/30 transition-all shadow-sm"
                title={`Current Tone: ${personalityTone}`}
              >
                <Settings className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                <span className="hidden sm:inline font-mono">{personalityTone}</span>
              </button>
            )}
            <button
              onClick={onOpenDashboard}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 transition-all shadow-md active:scale-95"
              title="Expand to Full Dashboard"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
          </div>
        </div>

        {/* Central Pixar WALL-E / EVE Companion Avatar Pod */}
        <div className="relative mb-8 flex flex-col items-center">
          {/* Pulsing Voice Aura Rings when in Speaking/Listening Mode */}
          {isListening && (
            <div className="absolute inset-0 rounded-full bg-cyan-400/30 dark:bg-cyan-500/40 animate-ping pointer-events-none scale-125" />
          )}

          <div
            onClick={handleToggleListening}
            className={`relative cursor-pointer transform hover:scale-105 transition-all duration-300 ${
              isListening ? "ring-4 ring-cyan-400 dark:ring-cyan-300 rounded-full shadow-[0_0_30px_#22d3ee]" : ""
            }`}
            title={isListening ? "Click to stop listening" : "Click companion to enter Speaking Mode"}
          >
            <AvatarDisplay
              eyeState={isListening ? "wide" : avatarState.eyeState}
              size="lg"
              actionTag=""
              glowColor={isListening ? "#22d3ee" : avatarState.glowColor}
            />
            {/* Status Indicator Glowing Dot */}
            <div className={`absolute bottom-1 right-2 w-5 h-5 border-2 border-white dark:border-slate-900 rounded-full shadow-lg ${
              isListening ? "bg-red-500 animate-bounce" : "bg-emerald-500 dark:bg-cyan-400 animate-pulse"
            }`} />
          </div>

          {/* Speaking Mode Listening Badge */}
          <button
            onClick={handleToggleListening}
            className={`mt-4 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-[0.15em] flex items-center gap-2 transition-all shadow-md ${
              isListening
                ? "bg-red-500 text-white animate-pulse"
                : "bg-white/80 dark:bg-white/10 text-indigo-700 dark:text-cyan-300 border border-slate-200 dark:border-white/15 hover:scale-105"
            }`}
          >
            {isListening ? (
              <>
                <Mic className="w-3.5 h-3.5 animate-bounce" />
                <span>Listening... Click to send</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                <span>Click Pod to Speak</span>
              </>
            )}
          </button>
        </div>

        {/* Speech / Thought Bubble - Frosted Glass Card */}
        <div className="relative mb-8 max-w-md w-full backdrop-blur-xl bg-white/80 dark:bg-white/10 border border-slate-200/80 dark:border-white/20 rounded-[40px] p-8 shadow-xl dark:shadow-2xl text-center">
          {/* TTS Audio Read Toggle Button */}
          <div className="absolute top-4 right-5 flex items-center gap-2">
            {latestMessage?.role === "assistant" && (
              <button
                onClick={() => speakText(latestMessage.text)}
                className={`p-1.5 rounded-full border transition-all ${
                  isSpeakingTts
                    ? "bg-cyan-500 text-slate-950 border-cyan-300 animate-pulse"
                    : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20 border-slate-200 dark:border-white/10"
                }`}
                title="Speak message aloud"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={() => setIsTtsEnabled(!isTtsEnabled)}
              className={`p-1.5 rounded-full border transition-all ${
                isTtsEnabled
                  ? "bg-indigo-50 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border-indigo-200 dark:border-cyan-400/30"
                  : "bg-slate-100 dark:bg-white/5 text-slate-400 border-slate-200 dark:border-white/10"
              }`}
              title={isTtsEnabled ? "Auto-Voice output enabled" : "Auto-Voice output muted"}
            >
              {isTtsEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Action Tag Tagline */}
          {(avatarState.actionTag || isListening) && (
            <p className="text-indigo-600 dark:text-cyan-300 font-mono text-xs mb-3 uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-1.5">
              {isListening ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span>VOICE INPUT MODE</span>
                </>
              ) : (
                avatarState.actionTag
              )}
            </p>
          )}

          <p className="text-slate-900 dark:text-white text-lg md:text-xl leading-relaxed font-light">
            {isListening ? (
              <span className="italic text-indigo-700 dark:text-cyan-300 font-normal">
                "{liveTranscript || "Speak now... I'm listening..."}"
              </span>
            ) : (
              `"${latestMessage?.text || "I noticed you're working hard! How can I keep your momentum going?"}"`
            )}
          </p>

          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-slate-200 dark:border-t-white/20" />
        </div>

        {/* Quick Action Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 p-2.5 rounded-full backdrop-blur-md bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 shadow-lg mb-6 transition-all hover:border-slate-300 dark:hover:border-white/20">
          {/* Action: Take a Break */}
          <button
            onClick={() => handleQuickAction("break")}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 font-medium text-xs hover:bg-slate-100 dark:hover:bg-white/10 active:scale-95 transition-all"
          >
            <Coffee className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <span>Take a Break</span>
          </button>

          <div className="w-[1px] h-4 bg-slate-300 dark:bg-white/20 hidden sm:block" />

          {/* Action: Focus Mode */}
          <button
            onClick={() => handleQuickAction("focus")}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 font-medium text-xs hover:bg-slate-100 dark:hover:bg-white/10 active:scale-95 transition-all"
          >
            <Zap className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
            <span>Focus Mode</span>
          </button>

          <div className="w-[1px] h-4 bg-slate-300 dark:bg-white/20 hidden sm:block" />

          {/* Action: Check Schedule */}
          <button
            onClick={() => handleQuickAction("schedule")}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 font-medium text-xs hover:bg-slate-100 dark:hover:bg-white/10 active:scale-95 transition-all"
          >
            <Calendar className="w-4 h-4 text-purple-600 dark:text-indigo-400" />
            <span>Check Schedule</span>
          </button>
        </div>

        {/* Feedback / Status Toast */}
        {feedbackMsg && (
          <div className="text-xs font-mono font-medium text-indigo-700 dark:text-cyan-300 bg-indigo-50 dark:bg-cyan-950/80 px-4 py-1.5 rounded-full border border-indigo-200 dark:border-cyan-500/30 animate-in fade-in duration-300 mb-6 shadow-md">
            {feedbackMsg}
          </div>
        )}

        {/* Input Bar / Voice Speaking Trigger - Frosted Glass Pill */}
        <form onSubmit={handleSend} className="w-full max-w-md relative">
          <div className="relative flex items-center backdrop-blur-md bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-full pl-4 pr-2 py-2 shadow-xl hover:border-slate-300 dark:hover:border-white/20 focus-within:border-indigo-500 dark:focus-within:border-cyan-400/50 transition-all">
            {/* Microphone Button */}
            <button
              type="button"
              onClick={handleToggleListening}
              className={`p-2 rounded-full transition-all mr-2 ${
                isListening
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-indigo-50 dark:bg-white/10 text-indigo-600 dark:text-cyan-300 hover:bg-indigo-100 dark:hover:bg-white/20"
              }`}
              title={isListening ? "Stop listening" : "Start speaking to companion"}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isListening ? "Listening..." : "Ask Mini or click mic..."}
              disabled={isLoadingAI || isListening}
              className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 pr-10 font-light"
            />
            <button
              type="submit"
              disabled={isLoadingAI || !inputText.trim()}
              className="w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 flex items-center justify-center shadow-lg shadow-indigo-500/20 dark:shadow-cyan-500/20 disabled:opacity-40 transition-all active:scale-95"
            >
              {isLoadingAI ? <RefreshCw className="w-4 h-4 animate-spin text-white dark:text-slate-950" /> : <Send className="w-4 h-4 stroke-[2.5]" />}
            </button>
          </div>
        </form>

        {/* Toggle Chat History Drawer */}
        <button
          onClick={() => setIsChatExpanded(!isChatExpanded)}
          className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
          <span>{isChatExpanded ? "Hide Companion Logs" : "View Companion Logs"}</span>
        </button>

        {/* Expandable Mini Chat Drawer */}
        {isChatExpanded && (
          <div className="mt-4 w-full max-w-md p-6 rounded-[32px] backdrop-blur-2xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-white/20 shadow-2xl max-h-64 overflow-y-auto space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-white/10">
              <span className="text-xs font-mono font-bold text-indigo-700 dark:text-cyan-300 uppercase tracking-[0.2em]">
                Companion Logs
              </span>
              <button onClick={() => setIsChatExpanded(false)}>
                <X className="w-4 h-4 text-slate-400 hover:text-slate-900 dark:hover:text-white" />
              </button>
            </div>
            {chatHistory.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-4 font-mono">No recent logs recorded.</p>
            ) : (
              chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col text-xs p-3 rounded-2xl backdrop-blur-md ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white dark:bg-cyan-500/20 dark:text-white border border-indigo-500 dark:border-cyan-400/30 ml-6 self-end"
                      : "bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-200 border border-slate-200 dark:border-white/10 mr-6"
                  }`}
                >
                  <span className="font-mono text-[10px] text-indigo-200 dark:text-cyan-300 uppercase tracking-wider mb-1">
                    {msg.role === "user" ? "You" : activeAvatar.name}
                  </span>
                  <span className="font-light leading-relaxed">{msg.text}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
