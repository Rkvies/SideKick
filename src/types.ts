export type EyeState =
  | "happy"
  | "thinking"
  | "excited"
  | "sad"
  | "focused"
  | "wink"
  | "alert"
  | "resting"
  | "normal";

export interface AvatarState {
  eyeState: EyeState;
  actionTag: string;
  isBobbing: boolean;
  lensTilt: number; // angle in degrees
  glowColor: "blue" | "cyan" | "yellow" | "purple" | "amber";
  expressionText: string;
}

export interface AvatarPersona {
  id: string;
  name: string;
  role: string;
  tags: string[];
  image: string;
  accentColor: string;
  description: string;
  personalityStyle: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  rawText?: string;
  actionTag?: string;
  eyeState?: EyeState;
  timestamp: string;
}

export interface TaskItem {
  id: string;
  title: string;
  priority: "High Priority" | "Medium Priority" | "Low Priority";
  project: string;
  completed: boolean;
}

export type ViewMode = "dashboard" | "mini-overlay" | "choose-avatar" | "screensaver";
export type ThemeMode = "light" | "dark";
export type PersonalityTone = "Witty" | "Professional" | "Very Encouraging";
