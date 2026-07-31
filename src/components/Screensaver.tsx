import React, { useEffect, useState } from "react";
import { AvatarPersona, AvatarState } from "../types";
import { AvatarDisplay } from "./AvatarDisplay";
import { Zap, Moon, Sparkles, Activity } from "lucide-react";

interface ScreensaverProps {
  activeAvatar: AvatarPersona;
  avatarState: AvatarState;
  onWakeUp: () => void;
}

export const Screensaver: React.FC<ScreensaverProps> = ({
  activeAvatar,
  avatarState,
  onWakeUp,
}) => {
  const [idleMessageIndex, setIdleMessageIndex] = useState(0);

  const idleMessages = [
    `Standing by... ${activeAvatar.name} is keeping watch over your workspace.`,
    "System in low-power idle state. All tasks preserved safely.",
    "Take your time! Rest is essential for peak creative flow.",
    `Need anything? Tap or move your mouse to wake ${activeAvatar.name}.`,
  ];

  // Periodically cycle gentle idle thought
  useEffect(() => {
    const interval = setInterval(() => {
      setIdleMessageIndex((prev) => (prev + 1) % idleMessages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [idleMessages.length]);

  return (
    <div
      onClick={onWakeUp}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between p-8 bg-[radial-gradient(circle_at_50%_50%,#0f172a_0%,#020617_100%)] text-white select-none cursor-pointer overflow-hidden animate-in fade-in duration-700"
    >
      {/* Background Floating Ambient Light Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-indigo-500/15 blur-[80px] pointer-events-none" />

      {/* Top Header Bar */}
      <div className="z-10 flex items-center justify-between w-full max-w-4xl px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping shadow-[0_0_10px_#22d3ee]" />
          <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-[0.2em] flex items-center gap-2">
            <Moon className="w-3.5 h-3.5" /> IDLE SCREENSAVER ACTIVE
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          5+ Min Inactivity Detected
        </span>
      </div>

      {/* Central Hero Stage: Avatar Pod */}
      <div className="z-10 flex flex-col items-center justify-center my-auto transform transition-transform duration-700 hover:scale-105">
        {/* Thought Bubble */}
        <div className="mb-8 max-w-lg px-8 py-4 rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl text-center relative animate-bounce-subtle">
          <div className="flex items-center justify-center gap-2 text-cyan-300 text-xs font-mono font-semibold uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" /> {activeAvatar.name} Sentient Pod
          </div>
          <p className="text-lg md:text-xl font-light text-slate-100 leading-relaxed">
            "{idleMessages[idleMessageIndex]}"
          </p>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-white/20" />
        </div>

        {/* Big Avatar */}
        <div className="relative group">
          {activeAvatar.id === "eve-mini" ? (
            <AvatarDisplay
              eyeState="resting"
              size="xl"
              actionTag="[Low Power Idle, Resting]"
              glowColor="cyan"
              isInteractive={false}
            />
          ) : (
            <div className="relative w-56 h-56 rounded-full overflow-hidden border-4 border-cyan-400/50 shadow-[0_0_50px_rgba(34,211,238,0.4)] bg-slate-900 flex items-center justify-center p-2">
              <img
                src={activeAvatar.image}
                alt={activeAvatar.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          )}
        </div>

        {/* Status indicator */}
        <div className="mt-8 flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Activity className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
          <span>Monitoring workspace • Zero CPU strain</span>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="z-10 flex flex-col items-center gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onWakeUp();
          }}
          className="px-8 py-3.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-[0_0_30px_rgba(34,211,238,0.5)] flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
        >
          <Zap className="w-4 h-4 stroke-[2.5]" />
          <span>Resume Active Workspace</span>
        </button>
        <p className="text-xs font-mono text-slate-400 tracking-wider">
          Move cursor, press any key, or click anywhere to exit
        </p>
      </div>
    </div>
  );
};
