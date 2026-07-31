import React from "react";
import { ViewMode, ThemeMode, AvatarPersona, PersonalityTone } from "../types";
import { Sun, Moon, Monitor, LayoutDashboard, Sparkles, Settings, Shield } from "lucide-react";

interface NavbarProps {
  viewMode: ViewMode;
  onSelectViewMode: (mode: ViewMode) => void;
  onOpenChooseCompanion: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeAvatar: AvatarPersona;
  personalityTone: PersonalityTone;
  onOpenSettings: () => void;
  onTriggerScreensaver?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  onSelectViewMode,
  onOpenChooseCompanion,
  theme,
  onToggleTheme,
  activeAvatar,
  personalityTone,
  onOpenSettings,
  onTriggerScreensaver,
}) => {
  return (
    <header className="w-full border-b border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/40 backdrop-blur-2xl sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Brand Identity */}
        <div
          onClick={() => onSelectViewMode("dashboard")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20 dark:shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              Mini-Companion <span className="text-indigo-600 dark:text-cyan-400 font-mono text-xs">v1.5</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-cyan-300/70 block font-mono uppercase tracking-[0.15em]">
              Sentient Digital Desktop Pod
            </span>
          </div>
        </div>

        {/* Center View Controls */}
        <div className="hidden sm:flex items-center p-1 rounded-full bg-slate-200/60 dark:bg-white/5 border border-slate-300/60 dark:border-white/10 backdrop-blur-md">
          <button
            onClick={() => onSelectViewMode("dashboard")}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === "dashboard"
                ? "bg-indigo-600 text-white shadow-md dark:bg-cyan-500 dark:text-slate-950 dark:shadow-lg dark:shadow-cyan-500/20"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => onSelectViewMode("mini-overlay")}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === "mini-overlay"
                ? "bg-indigo-600 text-white shadow-md dark:bg-cyan-500 dark:text-slate-950 dark:shadow-lg dark:shadow-cyan-500/20"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Mini Overlay</span>
          </button>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Screensaver Trigger Button */}
          {onTriggerScreensaver && (
            <button
              onClick={onTriggerScreensaver}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-indigo-50 dark:bg-cyan-950/80 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-500/30 hover:bg-indigo-100 dark:hover:bg-cyan-900/80 transition-all backdrop-blur-md"
              title="Test or trigger Idle Screensaver"
            >
              <Shield className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
              <span>Screensaver</span>
            </button>
          )}

          {/* Persona Switcher Quick Button */}
          <button
            onClick={onOpenChooseCompanion}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/80 dark:bg-white/10 text-slate-800 dark:text-cyan-300 border border-slate-200/80 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/20 transition-all backdrop-blur-md shadow-sm"
          >
            <span>{activeAvatar.name}</span>
          </button>

          {/* Settings Menu Button */}
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-400/30 hover:bg-indigo-100 dark:hover:bg-cyan-500/30 transition-all backdrop-blur-md shadow-sm"
            title="Open Companion Settings (Personality Tone)"
          >
            <Settings className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400 animate-spin-slow" />
            <span className="hidden sm:inline font-mono">{personalityTone}</span>
          </button>

          {/* Light / Dark Theme Switcher */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-full bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors border border-slate-200/80 dark:border-white/10 shadow-sm"
            title={`Switch to ${theme === "light" ? "Dark" : "Light"} mode`}
          >
            {theme === "light" ? <Moon className="w-4 h-4 text-indigo-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};

