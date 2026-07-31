import React from "react";
import { PersonalityTone, ThemeMode, AvatarPersona } from "../types";
import {
  X,
  Sparkles,
  Briefcase,
  HeartHandshake,
  Check,
  Moon,
  Sun,
  Sliders,
  Bot,
  Zap,
  Tag,
  MessageSquare,
} from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  personalityTone: PersonalityTone;
  onSelectPersonalityTone: (tone: PersonalityTone) => void;
  wakeName: string;
  onChangeWakeName: (name: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeAvatar: AvatarPersona;
  onOpenChooseCompanion: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  personalityTone,
  onSelectPersonalityTone,
  wakeName,
  onChangeWakeName,
  theme,
  onToggleTheme,
  activeAvatar,
  onOpenChooseCompanion,
}) => {
  if (!isOpen) return null;

  const toneOptions: {
    id: PersonalityTone;
    title: string;
    description: string;
    exampleText: string;
    icon: React.ReactNode;
    badgeColor: string;
  }[] = [
    {
      id: "Witty",
      title: "Witty & Playful",
      description: "Clever banter, light humor, Pixar WALL-E/EVE inspired charming robot vibes.",
      exampleText: '"[Excited Wave, Eyes ^-^] Beep-boop! Ready to crush some tasks or take over the world?"',
      icon: <Sparkles className="w-5 h-5 text-indigo-500 dark:text-cyan-400" />,
      badgeColor: "bg-indigo-500/10 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border-indigo-200 dark:border-cyan-400/30",
    },
    {
      id: "Professional",
      title: "Professional",
      description: "Direct, polite, structured, and focused like an executive assistant.",
      exampleText: '"[Nodding, Eyes ^-^] Good day. Systems operational and ready to facilitate your workflow."',
      icon: <Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      badgeColor: "bg-purple-500/10 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-400/30",
    },
    {
      id: "Very Encouraging",
      title: "Very Encouraging",
      description: "Overwhelmingly warm, enthusiastic, high-energy cheerleader with lots of praise.",
      exampleText: '"[Focused, Eyes Concentrating] You\'ve got this! I believe in you 100%! You\'re doing magic!"',
      icon: <HeartHandshake className="w-5 h-5 text-pink-600 dark:text-pink-400" />,
      badgeColor: "bg-pink-500/10 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-400/30",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 rounded-[36px] shadow-2xl p-6 sm:p-8 overflow-hidden transition-all duration-300 text-slate-900 dark:text-slate-100 max-h-[90vh] overflow-y-auto"
      >
        {/* Background Ambient Glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-cyan-950/80 text-indigo-600 dark:text-cyan-400 border border-indigo-200 dark:border-cyan-500/30">
              <Sliders className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                Companion Settings
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-light">
                Customize AI personality tone, theme preferences, and companion pod behavior.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: Personality Tone Toggle */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-400 flex items-center gap-2">
              <Bot className="w-4 h-4" /> AI Personality Speaking Tone
            </label>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Active: <strong className="text-indigo-600 dark:text-cyan-300">{personalityTone}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {toneOptions.map((option) => {
              const isSelected = personalityTone === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() => onSelectPersonalityTone(option.id)}
                  className={`relative p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? "bg-indigo-50/80 dark:bg-white/10 border-indigo-600 dark:border-cyan-400 shadow-md ring-2 ring-indigo-500/30 dark:ring-cyan-400/30"
                      : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:bg-slate-100/70 dark:hover:bg-white/10"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/80 dark:border-white/10">
                        {option.icon}
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-indigo-600 dark:bg-cyan-400 text-white dark:text-slate-950 flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                      {option.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug font-light mb-3">
                      {option.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 dark:border-white/10">
                    <span className="text-[10px] font-mono italic text-slate-500 dark:text-slate-400 block line-clamp-2">
                      {option.exampleText}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Custom Companion Wake Name */}
        <div className="space-y-3 pt-6 border-t border-slate-200 dark:border-white/10 mb-8">
          <div className="flex items-center justify-between">
            <label htmlFor="companion-wake-name-input" className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-400 flex items-center gap-2">
              <Tag className="w-4 h-4" /> Custom Companion Wake Name
            </label>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Injected into Gemini System Prompt
            </span>
          </div>

          <div className="relative flex items-center">
            <div className="absolute left-4 text-slate-400 dark:text-slate-500 pointer-events-none">
              <Bot className="w-4 h-4" />
            </div>
            <input
              id="companion-wake-name-input"
              type="text"
              value={wakeName}
              onChange={(e) => onChangeWakeName(e.target.value)}
              placeholder="e.g. Aura, Jarvis, Mini, EVE, Friday"
              maxLength={30}
              className="w-full pl-11 pr-24 py-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/15 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition-all shadow-inner"
            />
            <span className="absolute right-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-indigo-100 dark:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-400/30">
              {wakeName.trim() || "Default"}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light leading-relaxed">
            Specify how you want your AI companion to identify itself when responding to chat messages and proactive check-ins.
          </p>
        </div>

        {/* Section 3: Quick Preferences */}
        <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-white/10 mb-8">
          <label className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-400 flex items-center gap-2">
            <Zap className="w-4 h-4" /> Desktop Appearance & Companion
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Theme Mode Toggle Row */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Color Theme
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {theme === "light" ? "Light Mode Active" : "Dark Mode Active"}
                </span>
              </div>
              <button
                onClick={onToggleTheme}
                className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-sm flex items-center gap-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {theme === "light" ? (
                  <>
                    <Moon className="w-4 h-4 text-indigo-600" /> Dark
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" /> Light
                  </>
                )}
              </button>
            </div>

            {/* Persona Quick Switcher Row */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Active Persona
                </span>
                <span className="text-xs text-indigo-600 dark:text-cyan-300 font-semibold">
                  {activeAvatar.name} ({activeAvatar.role})
                </span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenChooseCompanion();
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 font-semibold text-xs shadow-md transition-all"
              >
                Change
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 font-semibold text-xs shadow-lg transition-all"
          >
            Done & Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
