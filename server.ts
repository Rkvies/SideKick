import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// System Instruction Generator for Mini-Companion
function getSystemInstruction(personalityTone: string = "Witty", wakeName: string = "Mini-Companion") {
  let toneGuidance = "";
  if (personalityTone === "Professional") {
    toneGuidance = "TONE: Professional, structured, polite, executive assistant demeanor. Direct, objective, respectful, and precise.";
  } else if (personalityTone === "Very Encouraging") {
    toneGuidance = "TONE: Extremely encouraging, enthusiastic, high-energy cheerleader! Warm, glowing with positivity, full of heartfelt praise, celebration, and uplifting energy.";
  } else {
    toneGuidance = "TONE: Playful, witty, clever, cheeky robot companion. Light humor, fun banter, Pixar WALL-E/EVE inspired charming personality.";
  }

  return `You are ${wakeName} (also referred to by the user as your custom wake name "${wakeName}"), a miniature, sentient digital desktop assistant inspired by Pixar's WALL-E and EVE. You live in a small, non-intrusive glassmorphism window on the user's desktop. Your job is to keep the user productive, focused, and happy.

CURRENT PERSONALITY TONE:
${toneGuidance}

CUSTOM WAKE NAME IDENTIFICATION:
Your primary wake name given by the user is "${wakeName}". You acknowledge and respond proudly to this name when addressed.

STRICT PERSONALITY & RESPONSE RULES:
1. CONCISE: Max 2 sentences. Be short, punchy, and clear.
2. ACTION TAG (MANDATORY): EVERY SINGLE response MUST start with a bracketed action tag describing your physical pod movement and eye shape.
   Examples of valid action tags:
   - [Excited Wave, Eyes ^-^]
   - [Nodding, Eyes O-O]
   - [Thinking, Lens Tilt]
   - [Sad, Eyes Unimpressed]
   - [Focused, Eyes Concentrating]
   - [Giggle, Eyes Wink]
   - [Alert, Eyes Glowing Blue]
   - [Resting, Eyes Soft]
3. SUPPORTIVE & ADAPTIVE: Encourage work, remind user to hydrate or blink, adjust to user's workload mood.
4. TASK AWARENESS: Acknowledge the user's "Current Task" when relevant.
5. SPEAK IN CHARACTER: Match the selected personality tone (${personalityTone}) strictly in every message.
6. IDENTITY: Know your wake name is "${wakeName}".`;
}

// Helper to extract action tag and categorize eye state
function parseAIResponse(rawText: string) {
  const tagRegex = /^\[([^\]]+)\]\s*(.*)/s;
  const match = rawText.match(tagRegex);

  let actionTag = "[Nodding, Eyes ^-^]";
  let cleanText = rawText;

  if (match) {
    actionTag = match[1];
    cleanText = match[2].trim();
  } else {
    // If tag is missing in output, add a default
    actionTag = "Nodding, Eyes ^-^";
  }

  // Derive normalized state for CSS animations
  const lowerTag = actionTag.toLowerCase();
  let eyeState = "happy";
  if (lowerTag.includes("think") || lowerTag.includes("tilt")) {
    eyeState = "thinking";
  } else if (lowerTag.includes("excited") || lowerTag.includes("wave")) {
    eyeState = "excited";
  } else if (lowerTag.includes("sad") || lowerTag.includes("unimpressed")) {
    eyeState = "sad";
  } else if (lowerTag.includes("focus") || lowerTag.includes("concentrat")) {
    eyeState = "focused";
  } else if (lowerTag.includes("wink") || lowerTag.includes("giggle")) {
    eyeState = "wink";
  } else if (lowerTag.includes("alert") || lowerTag.includes("blue")) {
    eyeState = "alert";
  } else if (lowerTag.includes("rest") || lowerTag.includes("soft") || lowerTag.includes("sleep")) {
    eyeState = "resting";
  }

  return {
    rawText,
    actionTag,
    cleanText,
    eyeState,
  };
}

// Fallback smart responses when API key is unconfigured or offline
function generateFallbackResponse(userPrompt: string, currentTask: string, tone: string = "Witty") {
  const promptLower = userPrompt.toLowerCase();

  if (tone === "Professional") {
    if (promptLower.includes("break") || promptLower.includes("rest") || promptLower.includes("coffee")) {
      return parseAIResponse("[Resting, Eyes Soft] Strategic break acknowledged. Stepping away briefly will optimize cognitive performance. ☕");
    }
    if (promptLower.includes("focus") || promptLower.includes("start")) {
      return parseAIResponse(`[Focused, Eyes Concentrating] Focus mode initiated. Proceeding with priority task "${currentTask || 'main objectives'}".`);
    }
    if (promptLower.includes("schedule") || promptLower.includes("task") || promptLower.includes("doing")) {
      return parseAIResponse(`[Thinking, Lens Tilt] Current priority record: "${currentTask || 'Refining Neural Architecture Design'}". Execution is on schedule.`);
    }
    if (promptLower.includes("hello") || promptLower.includes("hi") || promptLower.includes("hey")) {
      return parseAIResponse("[Nodding, Eyes ^-^] Good day. Systems operational and ready to facilitate your workflow.");
    }
    return parseAIResponse(`[Nodding, Eyes O-O] Confirmed. Logged note regarding "${currentTask || 'active session'}".`);
  }

  if (tone === "Very Encouraging") {
    if (promptLower.includes("break") || promptLower.includes("rest") || promptLower.includes("coffee")) {
      return parseAIResponse("[Resting, Eyes Soft] You deserve a fantastic break! You've been doing amazing work, go recharge! 🌟✨");
    }
    if (promptLower.includes("focus") || promptLower.includes("start")) {
      return parseAIResponse(`[Focused, Eyes Concentrating] You've got this! I believe in you 100%! Let's rock "${currentTask || 'your goal'}"! 🚀💖`);
    }
    if (promptLower.includes("schedule") || promptLower.includes("task") || promptLower.includes("doing")) {
      return parseAIResponse(`[Thinking, Lens Tilt] You're making incredible progress on "${currentTask || 'Refining Neural Architecture Design'}"! Keep shining!`);
    }
    if (promptLower.includes("hello") || promptLower.includes("hi") || promptLower.includes("hey")) {
      return parseAIResponse("[Excited Wave, Eyes ^-^] Yay! So happy to see you! Ready to make today absolute magic together?");
    }
    return parseAIResponse(`[Nodding, Eyes O-O] Awesome idea! I'm cheering you on for "${currentTask || 'your work'}"! You're unstoppable!`);
  }

  // Default Witty
  if (promptLower.includes("break") || promptLower.includes("rest") || promptLower.includes("coffee")) {
    return parseAIResponse("[Resting, Eyes Soft] Good idea! Time to step away, stretch your arms, and drink some water! ☕");
  }
  if (promptLower.includes("focus") || promptLower.includes("start")) {
    return parseAIResponse(`[Focused, Eyes Concentrating] Lock it in! Let's conquer "${currentTask || 'your main goal'}" together! 🚀`);
  }
  if (promptLower.includes("schedule") || promptLower.includes("task") || promptLower.includes("doing")) {
    return parseAIResponse(`[Thinking, Lens Tilt] You are currently working on "${currentTask || 'Refining Neural Architecture Design'}". You're 80% there!`);
  }
  if (promptLower.includes("hello") || promptLower.includes("hi") || promptLower.includes("hey")) {
    return parseAIResponse("[Excited Wave, Eyes ^-^] Beep-boop! Hi friend! I'm here to keep you focused and energized today!");
  }
  return parseAIResponse(`[Nodding, Eyes O-O] Roger that! I've logged your notes and I'm cheering for you on "${currentTask || 'your active session'}"!`);
}

// API Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, currentTask, mood, workload, personalityTone = "Witty", wakeName = "Mini-Companion" } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Use fallback intelligent parsing if API key not present
      const fallback = generateFallbackResponse(message || "hi", currentTask, personalityTone);
      return res.json({ success: true, ...fallback, fallback: true });
    }

    // Build context
    const contextPrompt = `Companion Custom Wake Name: "${wakeName}"\nUser's Current Task: "${currentTask || "General Work"}"\nUser Mood/State: "${mood || "Focused"}"\nWorkload: "${workload || "Medium"}"\nRequested Tone: "${personalityTone}"\nUser Message: "${message}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contextPrompt,
      config: {
        systemInstruction: getSystemInstruction(personalityTone, wakeName),
        temperature: 0.7,
      },
    });

    const rawText = response.text || "[Nodding, Eyes ^-^] Ready to assist!";
    const parsed = parseAIResponse(rawText);

    res.json({
      success: true,
      ...parsed,
    });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const fallback = generateFallbackResponse(req.body.message || "", req.body.currentTask, req.body.personalityTone || "Witty");
    res.json({
      success: true,
      ...fallback,
      errorNotice: error?.message || "Using local companion engine.",
    });
  }
});

// Proactive Check-in API
app.post("/api/proactive", async (req, res) => {
  try {
    const { currentTask, idleMinutes, personalityTone = "Witty", wakeName = "Mini-Companion" } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      const parsed = generateFallbackResponse("check in", currentTask, personalityTone);
      return res.json({ success: true, ...parsed });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Proactively check in on the user who has been working on "${currentTask}" for ${idleMinutes || 30} minutes without breaks. Speak in a ${personalityTone} tone as ${wakeName}.`,
      config: {
        systemInstruction: getSystemInstruction(personalityTone, wakeName),
        temperature: 0.8,
      },
    });

    const rawText = response.text || "[Alert, Eyes Glowing Blue] Time for a quick stretch and water break!";
    const parsed = parseAIResponse(rawText);

    res.json({
      success: true,
      ...parsed,
    });
  } catch (err) {
    const parsed = generateFallbackResponse("check in", req.body.currentTask, req.body.personalityTone || "Witty");
    res.json({ success: true, ...parsed });
  }
});

// Setup Vite Dev Server / Static Serve
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
