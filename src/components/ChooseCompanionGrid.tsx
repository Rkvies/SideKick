import React from "react";
import { AvatarPersona, ThemeMode } from "../types";
import { PRESET_AVATARS } from "../data/avatars";
import { AvatarDisplay } from "./AvatarDisplay";
import { Check, Sparkles, ArrowRight, UserPlus } from "lucide-react";

interface ChooseCompanionGridProps {
  activeAvatar: AvatarPersona;
  onSelectAvatar: (avatar: AvatarPersona) => void;
  onContinue: () => void;
  theme: ThemeMode;
}

export const ChooseCompanionGrid: React.FC<ChooseCompanionGridProps> = ({
  activeAvatar,
  onSelectAvatar,
  onContinue,
  theme,
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 animate-in fade-in duration-500">
      {/* Title Section */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-cyan-500/20 border border-indigo-200 dark:border-cyan-400/30 text-indigo-700 dark:text-cyan-300 text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" /> Desktop AI Persona Selection
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
          Choose Your Companion
        </h1>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto font-light">
          Select the miniature AI persona that will assist your digital journey and keep you in flow state.
        </p>
      </div>

      {/* Grid of Avatars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {PRESET_AVATARS.map((avatar) => {
          const isSelected = activeAvatar.id === avatar.id;
          return (
            <div
              key={avatar.id}
              onClick={() => onSelectAvatar(avatar)}
              className={`group relative rounded-[32px] p-6 flex flex-col items-center text-center cursor-pointer transition-all duration-300 backdrop-blur-2xl border ${
                isSelected
                  ? "bg-white/90 dark:bg-white/15 border-indigo-600 dark:border-cyan-400 shadow-xl dark:shadow-[0_0_30px_rgba(34,211,238,0.3)] scale-[1.02]"
                  : "bg-white/70 dark:bg-white/5 border-slate-200/80 dark:border-white/10 hover:bg-white/90 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:-translate-y-1 shadow-lg"
              }`}
            >
              {/* Selected Badge */}
              {isSelected && (
                <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-indigo-600 dark:bg-cyan-400 text-white dark:text-slate-950 flex items-center justify-center shadow-lg shadow-indigo-500/30 dark:shadow-cyan-400/30">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
              )}

              {/* Avatar Image / CSS Render */}
              <div className="relative w-28 h-28 mb-4 flex items-center justify-center">
                {avatar.id === "eve-mini" ? (
                  <AvatarDisplay eyeState={isSelected ? "excited" : "happy"} size="md" actionTag="" />
                ) : (
                  <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-indigo-200 dark:border-white/30 shadow-inner bg-slate-100 dark:bg-slate-800 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={avatar.image}
                      alt={avatar.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Persona Metadata */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                {avatar.name}
              </h3>
              <p className="text-xs font-mono font-semibold text-indigo-600 dark:text-cyan-300 uppercase tracking-[0.15em] mb-3">
                {avatar.role}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                {avatar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Select Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectAvatar(avatar);
                }}
                className={`w-full py-2.5 rounded-2xl font-semibold text-xs transition-all duration-200 shadow-md ${
                  isSelected
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:shadow-cyan-500/20"
                    : "bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/20 border border-slate-200 dark:border-white/15"
                }`}
              >
                {isSelected ? "Active Companion" : `Select ${avatar.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <button
          onClick={onContinue}
          className="px-8 py-3.5 rounded-full font-semibold text-sm bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 shadow-xl shadow-indigo-500/20 dark:shadow-cyan-500/20 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
        >
          <span>Confirm {activeAvatar.name} & Launch Desktop</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
        <button
          onClick={onContinue}
          className="px-6 py-3.5 rounded-full font-semibold text-sm bg-white/80 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 backdrop-blur-md transition-all shadow-sm"
        >
          Skip for Now
        </button>
      </div>
    </div>
  );
};
