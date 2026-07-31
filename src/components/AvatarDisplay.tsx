import React from "react";
import { EyeState } from "../types";

interface AvatarDisplayProps {
  eyeState?: EyeState;
  size?: "sm" | "md" | "lg" | "xl";
  actionTag?: string;
  isInteractive?: boolean;
  glowColor?: "blue" | "cyan" | "yellow" | "purple" | "amber";
  showSpeechBubble?: boolean;
  speechText?: string;
  onClick?: () => void;
}

export const AvatarDisplay: React.FC<AvatarDisplayProps> = ({
  eyeState = "happy",
  size = "md",
  actionTag = "[Nodding, Eyes ^-^]",
  isInteractive = true,
  glowColor = "cyan",
  showSpeechBubble = false,
  speechText = "How can I help you today?",
  onClick,
}) => {
  // Size mappings
  const sizeClasses = {
    sm: "w-20 h-20",
    md: "w-32 h-32",
    lg: "w-44 h-44",
    xl: "w-56 h-56",
  };

  const visorSizes = {
    sm: "w-14 h-9",
    md: "w-24 h-14",
    lg: "w-32 h-20",
    xl: "w-40 h-24",
  };

  // Color glow mappings
  const glowStyles = {
    cyan: "from-cyan-400 to-blue-500 shadow-[0_0_30px_rgba(56,189,248,0.4)]",
    blue: "from-indigo-400 to-blue-600 shadow-[0_0_30px_rgba(99,102,241,0.4)]",
    yellow: "from-amber-300 to-yellow-500 shadow-[0_0_30px_rgba(245,158,11,0.5)]",
    purple: "from-purple-400 to-indigo-600 shadow-[0_0_30px_rgba(168,85,247,0.4)]",
    amber: "from-amber-400 to-orange-500 shadow-[0_0_30px_rgba(251,146,60,0.4)]",
  };

  // Lens Tilt based on EyeState
  const lensRotation =
    eyeState === "thinking"
      ? "rotate-[-7deg]"
      : eyeState === "excited"
      ? "rotate-[3deg]"
      : eyeState === "wink"
      ? "rotate-[4deg]"
      : "rotate-0";

  // Eye SVG shapes according to Pixar WALL-E/EVE inspired states
  const renderEyes = () => {
    switch (eyeState) {
      case "excited":
        return (
          <div className="flex items-center justify-center gap-3 animate-pulse">
            {/* ^-^ Happy Wide Arcs */}
            <svg className="w-8 h-8 text-cyan-300 drop-shadow-[0_0_8px_rgba(103,232,249,0.9)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
              <path d="M4 14 Q12 4 20 14" />
            </svg>
            <svg className="w-8 h-8 text-cyan-300 drop-shadow-[0_0_8px_rgba(103,232,249,0.9)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
              <path d="M4 14 Q12 4 20 14" />
            </svg>
          </div>
        );

      case "thinking":
        return (
          <div className="flex items-center justify-center gap-3">
            {/* One eye tilted circle, one eye narrow oval */}
            <div className="w-4 h-5 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9] animate-bounce" />
            <div className="w-5 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
          </div>
        );

      case "focused":
        return (
          <div className="flex items-center justify-center gap-3">
            {/* Sleek, sharp, high-precision laser-blue ovals */}
            <div className="w-6 h-3 rounded-md bg-blue-400 shadow-[0_0_12px_#60a5fa] border border-cyan-200" />
            <div className="w-6 h-3 rounded-md bg-blue-400 shadow-[0_0_12px_#60a5fa] border border-cyan-200" />
          </div>
        );

      case "sad":
        return (
          <div className="flex items-center justify-center gap-3">
            {/* u u Drooping arcs */}
            <svg className="w-7 h-6 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.8)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M4 10 Q12 18 20 10" />
            </svg>
            <svg className="w-7 h-6 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.8)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M4 10 Q12 18 20 10" />
            </svg>
          </div>
        );

      case "wink":
        return (
          <div className="flex items-center justify-center gap-3">
            {/* One ^, one wink line */}
            <svg className="w-7 h-7 text-cyan-300 drop-shadow-[0_0_8px_rgba(103,232,249,0.9)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
              <path d="M4 14 Q12 4 20 14" />
            </svg>
            <div className="w-5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
          </div>
        );

      case "alert":
        return (
          <div className="flex items-center justify-center gap-3">
            {/* Glowing yellow ring circles like WALL-E surprise */}
            <div className="w-5 h-5 rounded-full border-2 border-yellow-300 bg-yellow-400/80 shadow-[0_0_12px_#facc15] animate-ping" />
            <div className="w-5 h-5 rounded-full border-2 border-yellow-300 bg-yellow-400/80 shadow-[0_0_12px_#facc15] animate-ping" />
          </div>
        );

      case "resting":
        return (
          <div className="flex items-center justify-center gap-3 opacity-80">
            {/* Sleepy horizontal lines */}
            <div className="w-6 h-1 rounded-full bg-cyan-200/70 shadow-[0_0_6px_#a5f3fc]" />
            <div className="w-6 h-1 rounded-full bg-cyan-200/70 shadow-[0_0_6px_#a5f3fc]" />
          </div>
        );

      case "happy":
      default:
        return (
          <div className="flex items-center justify-center gap-3">
            {/* Classic EVE glowing cyan pills ^-^ */}
            <div className="w-5 h-4 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9] transition-all duration-300 transform group-hover:scale-110" />
            <div className="w-5 h-4 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9] transition-all duration-300 transform group-hover:scale-110" />
          </div>
        );
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none group">
      {/* Optional Chat Speech Bubble */}
      {showSpeechBubble && (
        <div className="relative mb-3 max-w-xs px-4 py-2.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg animate-bounce-subtle text-slate-800 dark:text-slate-100 text-xs md:text-sm font-medium text-center z-20">
          <p>{speechText}</p>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white/80 dark:border-t-slate-900/80" />
        </div>
      )}

      {/* Main Floating Robot Pod */}
      <div
        onClick={onClick}
        className={`relative ${sizeClasses[size]} cursor-pointer transition-transform duration-500 ease-out active:scale-95`}
      >
        {/* Outer Atmospheric Aura / Pulsing Halo */}
        <div
          className={`absolute -inset-2 rounded-full bg-gradient-to-tr ${glowStyles[glowColor]} opacity-60 blur-xl group-hover:opacity-90 transition-opacity duration-700 animate-pulse`}
        />

        {/* EVE/WALL-E Outer Pearlescent Chassis */}
        <div className="relative w-full h-full rounded-full bg-gradient-to-b from-white via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 border-2 border-white/80 dark:border-white/20 shadow-2xl flex flex-col items-center justify-center p-2 overflow-hidden backdrop-blur-md">
          {/* Top Chassis Specular Highlight */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3/4 h-2.5 rounded-full bg-white/60 dark:bg-white/10 blur-[1px]" />

          {/* Magnetic Floating Head visor container */}
          <div
            className={`relative ${visorSizes[size]} rounded-2xl bg-slate-950 border border-slate-800/80 shadow-inner flex items-center justify-center transition-all duration-300 ${lensRotation}`}
          >
            {/* Visor Specular Curve */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-500/10 via-transparent to-white/20 pointer-events-none" />

            {/* Render Digital Eyes */}
            {renderEyes()}

            {/* Subtle EVE Mouth / Status LED bar */}
            <div className="absolute bottom-1 w-4 h-0.5 rounded-full bg-cyan-400/40" />
          </div>

          {/* Lower Chassis Subtle Logo/Chest Accent */}
          <div className="mt-2 flex items-center gap-1 opacity-75">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
            <div className="w-3 h-0.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>

          {/* Bottom Chassis Ambient Shadow Reflection */}
          <div className="absolute bottom-0 inset-x-0 h-3 bg-gradient-to-t from-slate-400/20 dark:from-black/40 to-transparent pointer-events-none" />
        </div>

        {/* Live Action Tag Label Badge */}
        {actionTag && (
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-slate-900/80 dark:bg-slate-100/90 text-cyan-300 dark:text-slate-900 text-[10px] font-mono font-semibold tracking-wide whitespace-nowrap shadow-md backdrop-blur-md border border-cyan-500/30">
            {actionTag}
          </div>
        )}
      </div>
    </div>
  );
};
