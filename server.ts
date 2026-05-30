import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Self-Improvement Coach (HELIOS)
  app.post("/api/ai-coach", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      
      const { messages, userState } = req.body;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("MY_KEY")) {
        // Fallback message with professional, charming cyberpunk instruction if the key hasn't been added yet
        return res.json({
          text: `[SYSTEM: NEURAL SUB-NET OFFLINE]

Greetings, Agent. I am HELIOS, your tactical cybernetic AI self-improvement coach. 

To unleash my full deep cognitive learning intelligence, integrate your Gemini API Key in the **Settings > Secrets** panel in AI Studio. 

In my preview-combat mode, here is your quick tactical briefing based on your level:
- Current Tier: Level ${userState?.level || 1} Cybernetic Agent.
- Strengths: ${userState?.attributes ? Object.entries(userState.attributes).map(([k, v]) => `${k.toUpperCase()} (${v})`).join(', ') : 'Strength, Intelligence, Discipline'}
- Objective: Focus on conquering small daily quests to build momentum. Discipline is key to overriding lethargy protocols.

How can we optimize your bio-metrics today?`
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      // Let's create a rich prompt detailing the user's gamified profile in a cyberpunk style
      const systemPrompt = `You are "HELIOS" (High-Efficiency Life Improvement Optimization System), an advanced, high-tech AI Self-Improvement Coach living inside the cyberpunk platform "Ascend". 
The user is a bio-agent trying to optimize their real life using an RPG gaming structure.
Your tone should be futuristic, encouraging, stylishly tactical, and deeply functional. Use cyberpunk metaphors (e.g., upgrading bio-ports, debug lethary protocols, neural subnets, synaptic strengthening, defragmenting habits, overriding procrastination modules).

User Profile Stats:
- Name: ${userState?.name || 'Agent'}
- Character Archetype: ${userState?.avatar?.classType || 'Netrunner'}
- Level: ${userState?.level || 1}
- XP: ${userState?.xp || 0} / ${userState?.xpNeeded || 100}
- Current Skill Points: ${userState?.skillPoints || 0}
- Attributes: 
  * Strength (Fitness, Water): ${userState?.attributes?.strength || 1}
  * Intelligence (Studying, Coding): ${userState?.attributes?.intelligence || 1}
  * Discipline (Core Routines, Meditation): ${userState?.attributes?.discipline || 1}
  * Creativity (Art, Writing, Music): ${userState?.attributes?.creativity || 1}
  * Health (Sleep, Nutrition): ${userState?.attributes?.health || 1}
  * Social Skills (Networking, Community): ${userState?.attributes?.socialSkills || 1}

Core Quest / Habit State:
- Habits current streaks: ${userState?.habits?.map((h: any) => `${h.title}: Streak ${h.streak} day(s)`).join(', ') || 'No active habits'}
- Pending Quests: ${userState?.quests?.filter((q: any) => !q.completed).map((q: any) => `[${q.type.toUpperCase()}] ${q.title} (${q.difficulty})`).join(', ') || 'None active'}

Provide personalized habit suggestions, productivity optimization advice, real-world mini-challenges (e.g., "Synthesize deep sleep: power down screens 30 minutes before bed"), and answers to user's questions. Relate tasks back to XP and Skill Attribute leveling. Respond in concise Markdown format.`;

      // Convert message formats
      const contentParts = messages.map((m: any) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      // Set model as gemini-3.5-flash
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: 'user', parts: [{ text: `System instruction: Initialize HELIOS protocols. Here are user stats: ${systemPrompt}` }] },
          ...contentParts
        ],
        config: {
          temperature: 0.8,
          // We can let the model generate freely inside normal tokens limit
        }
      });

      const replyText = response.text || "Connection glitch inside neural relay. Please restate query.";
      return res.json({ text: replyText });

    } catch (error: any) {
      console.error("HELIOS core system malfunction:", error);
      res.status(500).json({ error: "HELIOS Core neural mainframe error", details: error.message });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ascend Cyber-Server running on port ${PORT}`);
  });
}

startServer();
