import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy client setup to prevent startup crashes if GEMINI_API_KEY is not defined
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Full mock database of realistic recommendations for immediate local fallback
function getMockRecommendation(mood: string, tempo: string, style: string): any {
  const moods = mood.toLowerCase();
  const styles = style.toLowerCase();
  
  if (moods.includes("party") || moods.includes("energetic") || styles.includes("hyper") || tempo === "high") {
    return {
      title: "Neon Hyperdrive Overload",
      bpm: 145,
      artistName: "Aria-9",
      description: `A customized high-octane hyperpop and future-bass fusion configured specifically for your "${mood}" sensory settings. It couples ultra-sonic vocal glides with cybernetic baseline pulses.`,
      matchScore: 98,
      synthsUsed: ["DX-9 Cyber-Vocalizer", "Quantum Filter Deck", "Juno-106 Modular Core"]
    };
  } else if (moods.includes("chill") || moods.includes("focus") || styles.includes("ambient") || tempo === "low") {
    return {
      title: "Nebula Drift",
      bpm: 72,
      artistName: "V01D-W4LKER",
      description: `A cold, soothing space-ambient soundscape selected for your chilling and hacking drift session. It generates endless zero-g resonance frequencies to help stabilize neural bandwidth.`,
      matchScore: 95,
      synthsUsed: ["Cosmic Telemetry Oscillator", "Sub-Zero Reverb Module", "Hydrasynth Drone Array"]
    };
  } else {
    return {
      title: "Chroma Horizon Runner",
      bpm: 110,
      artistName: "Neon Sentinel",
      description: `An 80s inspired retro-outrun grid traveler optimized for your ${mood} mood selector. It blends analogue filter sweeps and deep arpeggiators matching standard cyberdeck standards.`,
      matchScore: 92,
      synthsUsed: ["1984 Eurorack Eurorouter", "Korg MS-20 Neural Wave", "Simulated Roland JP-8000"]
    };
  }
}

// AI recommendations API endpoints using Gemini
app.post("/api/recommendations", async (req, res) => {
  try {
    const { mood, tempo, sonicStyle, duration } = req.body;
    
    if (!mood || !tempo || !sonicStyle) {
      return res.status(400).json({ error: "Required fields (mood, tempo, sonicStyle) are missing." });
    }

    const ai = getGenAI();
    
    if (!ai) {
      // Graceful fallback with zero latency when API key isn't provided or set
      const fallback = getMockRecommendation(mood, tempo, sonicStyle);
      return res.json({
        recommendation: fallback,
        apiKeyMissing: true,
        message: "StarBeat is running in local sandbox fallback mode. Set GEMINI_API_KEY in Settings > Secrets for active live AI-generated quantum tracks."
      });
    }

    const prompt = `You are StarBeat's Core Neural Recommender Engine. 
You analyze the user's high-tech cybernetic audio requirements and generate a customized futuristic synth-track recommendation designed for their mind-link deck system.

User Session Details:
- Sensory Mood requested: ${mood}
- Target Deck Beats/Tempo: ${tempo} BPM category
- Cyber sonic profile: ${sonicStyle}
- Target session length: ${duration || 3} minutes

Formulate an original, immersive cyber-track metadata structure. Provide a futuristic title, matching artist (prefer Aria-9, Neon Sentinel, V01D-W4LKER or invent a highly stylish cyberpunk pseudonym), bpm (integer value between 60 and 180), description of why it fits their current mood cyber-mesh, match score (integer between 80 and 99), and an array of 2 to 4 tech synthesizers used (like 'DX7 Neural Module', 'Poly-Vocal Matrix', 'Quantum sub-oscillator'). Return ONLY a valid JSON object matching the requested schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Futuristic song title" },
            bpm: { type: Type.INTEGER, description: "BPM of the suggested track" },
            artistName: { type: Type.STRING, description: "Name of the cyberpunk artist" },
            description: { type: Type.STRING, description: "Deep cyberpunk style explanation of the recommendation" },
            matchScore: { type: Type.INTEGER, description: "Match score percentage" },
            synthsUsed: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of sci-fi cyber synthesizers and audio processors"
            }
          },
          required: ["title", "bpm", "artistName", "description", "matchScore", "synthsUsed"]
        }
      }
    });

    const textOutput = response.text ? response.text.trim() : "";
    if (!textOutput) {
      throw new Error("No text output received from AI recommender");
    }

    const recommendation = JSON.parse(textOutput);
    res.json({ recommendation, apiKeyMissing: false });

  } catch (error: any) {
    console.error("AI recommender error:", error);
    // Safe recovery so the application never fails
    res.json({
      recommendation: getMockRecommendation("neutral", "medium", "ambient"),
      error: error.message,
      apiKeyMissing: false,
      message: "Neural connection error. Switched automatically to StarBeat cyber-net recovery track."
    });
  }
});

// Setup development or production environment
async function launch() {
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
    console.log(`StarBeat active at http://localhost:${PORT} in virtual space.`);
  });
}

launch();
