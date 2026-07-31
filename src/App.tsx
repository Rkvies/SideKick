import React, { useState, useEffect, useRef } from "react";
import { AvatarPersona, AvatarState, ChatMessage, TaskItem, ThemeMode, ViewMode, PersonalityTone } from "./types";
import { PRESET_AVATARS } from "./data/avatars";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/Dashboard";
import { MiniOverlay } from "./components/MiniOverlay";
import { ChooseCompanionGrid } from "./components/ChooseCompanionGrid";
import { Screensaver } from "./components/Screensaver";
import { SettingsModal } from "./components/SettingsModal";

const IDLE_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes idle duration

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [viewMode, setViewMode] = useState<ViewMode | "choose-avatar">("dashboard");
  const [activeAvatar, setActiveAvatar] = useState<AvatarPersona>(PRESET_AVATARS[0]);
  const [personalityTone, setPersonalityTone] = useState<PersonalityTone>("Witty");
  const [wakeName, setWakeName] = useState<string>("Mini-Companion");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const lastActivityRef = useRef<number>(Date.now());
  const prevViewModeRef = useRef<ViewMode | "choose-avatar">("dashboard");

  const [currentTask, setCurrentTask] = useState<TaskItem>({
    id: "task-1",
    title: "Refining Neural Architecture Design",
    priority: "High Priority",
    project: "Quantum Core",
    completed: false,
  });

  const [avatarState, setAvatarState] = useState<AvatarState>({
    eyeState: "happy",
    actionTag: "[Excited Wave, Eyes ^-^]",
    isBobbing: true,
    lensTilt: 0,
    glowColor: "cyan",
    expressionText: "Happy & Energetic",
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      text: "Beep-boop! Hi! I'm your Mini-Companion. Ready to stay focused and productive together?",
      rawText: "[Excited Wave, Eyes ^-^] Beep-boop! Hi! I'm your Mini-Companion. Ready to stay focused and productive together?",
      actionTag: "[Excited Wave, Eyes ^-^]",
      eyeState: "happy",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Sync theme to root html element class
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Handle Idle Detection & Global Activity Tracking
  useEffect(() => {
    const handleUserActivity = () => {
      lastActivityRef.current = Date.now();
    };

    const events = ["mousemove", "mousedown", "keydown", "touchstart", "scroll"];
    events.forEach((evt) => window.addEventListener(evt, handleUserActivity, { passive: true }));

    // Check for idle state every 1 second
    const interval = setInterval(() => {
      const timeSinceLastActivity = Date.now() - lastActivityRef.current;
      if (timeSinceLastActivity >= IDLE_TIMEOUT_MS) {
        setViewMode((currentMode) => {
          if (currentMode !== "screensaver") {
            prevViewModeRef.current = currentMode;
            return "screensaver";
          }
          return currentMode;
        });
      }
    }, 1000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, handleUserActivity));
      clearInterval(interval);
    };
  }, []);

  // Exit Screensaver / Wake up
  const handleWakeUp = () => {
    lastActivityRef.current = Date.now();
    setViewMode((current) => {
      if (current === "screensaver") {
        return prevViewModeRef.current || "dashboard";
      }
      return current;
    });
  };

  const handleTriggerScreensaverManually = () => {
    setViewMode((current) => {
      if (current !== "screensaver") {
        prevViewModeRef.current = current;
      }
      return "screensaver";
    });
  };

  // Toggle Theme
  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Send Message to Gemini API
  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setIsLoadingAI(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          currentTask: currentTask.title,
          personalityTone,
          wakeName: wakeName.trim() || "Mini-Companion",
          chatHistory: chatHistory.slice(-6),
        }),
      });

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        text: data.cleanText || "All systems operational! How else can I assist?",
        rawText: data.rawText,
        actionTag: data.actionTag || "[Nodding, Eyes ^-^]",
        eyeState: data.eyeState || "happy",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setChatHistory((prev) => [...prev, aiMsg]);

      // Update avatar state animation triggers
      setAvatarState({
        eyeState: data.eyeState || "happy",
        actionTag: data.actionTag || "[Nodding, Eyes ^-^]",
        isBobbing: true,
        lensTilt: data.eyeState === "thinking" ? 8 : 0,
        glowColor:
          data.eyeState === "alert"
            ? "yellow"
            : data.eyeState === "focused"
            ? "blue"
            : data.eyeState === "sad"
            ? "amber"
            : "cyan",
        expressionText: data.actionTag || "Happy",
      });
    } catch (err) {
      console.error("Chat API Error:", err);
      // Fallback local response
      const fallbackAiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        text: `[Nodding, Eyes ^-^] Roger that! Logged your note for "${currentTask.title}".`,
        actionTag: "[Nodding, Eyes ^-^]",
        eyeState: "happy",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setChatHistory((prev) => [...prev, fallbackAiMsg]);
    } finally {
      setIsLoadingAI(false);
    }
  };

  // Quick Action Handler
  const handleTriggerAction = async (actionType: "break" | "focus" | "schedule") => {
    if (actionType === "break") {
      setAvatarState((prev) => ({
        ...prev,
        eyeState: "resting",
        actionTag: "[Resting, Eyes Soft]",
        glowColor: "cyan",
      }));
      await handleSendMessage("I am taking a quick 5-minute break.");
    } else if (actionType === "focus") {
      setAvatarState((prev) => ({
        ...prev,
        eyeState: "focused",
        actionTag: "[Focused, Eyes Concentrating]",
        glowColor: "blue",
      }));
      await handleSendMessage("Starting a 25-minute deep focus Pomodoro session.");
    } else if (actionType === "schedule") {
      setAvatarState((prev) => ({
        ...prev,
        eyeState: "thinking",
        actionTag: "[Thinking, Lens Tilt]",
        glowColor: "cyan",
      }));
      await handleSendMessage("Can you give me a summary of my active task schedule?");
    }
  };

  const handleUpdateTask = (title: string, priority?: "High Priority" | "Medium Priority" | "Low Priority") => {
    setCurrentTask((prev) => ({
      ...prev,
      title,
      priority: priority || prev.priority,
    }));
  };

  return (
    <div className="min-h-screen font-sans flex flex-col transition-colors duration-500 bg-[radial-gradient(circle_at_0%_0%,#f8fafc_0%,#e2e8f0_50%,#ddd6fe_100%)] dark:bg-[radial-gradient(circle_at_0%_0%,#0f172a_0%,#1e1b4b_100%)] text-slate-900 dark:text-slate-100 selection:bg-indigo-500 selection:text-white dark:selection:bg-cyan-500 dark:selection:text-slate-950">
      {/* Settings Modal Dialog */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        personalityTone={personalityTone}
        onSelectPersonalityTone={setPersonalityTone}
        wakeName={wakeName}
        onChangeWakeName={setWakeName}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeAvatar={activeAvatar}
        onOpenChooseCompanion={() => setViewMode("choose-avatar")}
      />

      {/* Navigation Header */}
      <Navbar
        viewMode={viewMode === "choose-avatar" || viewMode === "screensaver" ? "dashboard" : viewMode}
        onSelectViewMode={(mode) => setViewMode(mode)}
        onOpenChooseCompanion={() => setViewMode("choose-avatar")}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeAvatar={activeAvatar}
        personalityTone={personalityTone}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onTriggerScreensaver={handleTriggerScreensaverManually}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-center">
        {viewMode === "screensaver" && (
          <Screensaver
            activeAvatar={activeAvatar}
            avatarState={avatarState}
            onWakeUp={handleWakeUp}
          />
        )}

        {viewMode === "choose-avatar" && (
          <ChooseCompanionGrid
            activeAvatar={activeAvatar}
            onSelectAvatar={(avatar) => setActiveAvatar(avatar)}
            onContinue={() => setViewMode("dashboard")}
            theme={theme}
          />
        )}

        {viewMode === "dashboard" && (
          <Dashboard
            activeAvatar={activeAvatar}
            avatarState={avatarState}
            currentTask={currentTask}
            onUpdateTask={handleUpdateTask}
            chatHistory={chatHistory}
            onSendMessage={handleSendMessage}
            onTriggerAction={handleTriggerAction}
            onOpenChooseCompanion={() => setViewMode("choose-avatar")}
            onSwitchViewMode={setViewMode}
            theme={theme}
            personalityTone={personalityTone}
            onOpenSettings={() => setIsSettingsOpen(true)}
            isLoadingAI={isLoadingAI}
          />
        )}

        {viewMode === "mini-overlay" && (
          <MiniOverlay
            activeAvatar={activeAvatar}
            avatarState={avatarState}
            currentTask={currentTask}
            chatHistory={chatHistory}
            onSendMessage={handleSendMessage}
            onTriggerAction={handleTriggerAction}
            onOpenDashboard={() => setViewMode("dashboard")}
            theme={theme}
            personalityTone={personalityTone}
            onOpenSettings={() => setIsSettingsOpen(true)}
            isLoadingAI={isLoadingAI}
          />
        )}
      </main>
    </div>
  );
}
