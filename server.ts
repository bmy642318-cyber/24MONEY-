import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Gemini AI Investment Advisor Endpoint
  app.post("/api/advisor", async (req, res) => {
    try {
      const { prompt, currentBalance, machines } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          advice: `Based on your budget of UGX ${(currentBalance || 0).toLocaleString()}, we recommend starting with CA 1 (Popular Entry - UGX 25,000) or CA 2 (High Yield - UGX 45,000) to maximize your initial 24/7 daily compounding returns with 200% yield efficiency.`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are the Creative Assembly AI Machine Financial Strategist for 24money. 
You advise users on optimal machine purchase strategies based on their budget in UGX (Ugandan Shillings).
Machine tiers:
- CA 1 (UGX 25,000, UGX 50,000/day, 2 days, Total UGX 100,000)
- CA 2 (UGX 45,000, UGX 70,000/day, 3 days, Total UGX 210,000)
- CA 3 (UGX 68,000, UGX 75,500/day, 4 days, Total UGX 302,000)
- CA 4 (UGX 108,000, UGX 130,000/day, 5 days, Total UGX 650,000)
- CA 5 (UGX 158,000, UGX 117,500/day, 6 days, Total UGX 705,000)
- CA 6 (UGX 228,000, UGX 100,625/day, 8 days, Total UGX 805,000)
- CA 7 (UGX 308,000, UGX 120,800/day, 10 days, Total UGX 1,208,000)
Provide concise, highly encouraging, and structured financial strategy steps with exact ROI calculations in UGX. Keep response under 150 words.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt || `Recommend the best machine tier strategy for a budget of UGX ${(currentBalance || 25000).toLocaleString()}`,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({ advice: response.text });
    } catch (error: any) {
      console.error("AI Advisor error:", error);
      return res.json({
        advice: "AI Strategy: To achieve rapid daily compounding, allocate funds into CA 1 (UGX 25,000) or CA 2 (UGX 45,000). Both generate immediate 24/7 automated yields that can be reinvested into higher machine tiers or withdrawn to MTN/Airtel Money."
      });
    }
  });

  // Vite middleware for development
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
    console.log(`24money server running on http://localhost:${PORT}`);
  });
}

startServer();
