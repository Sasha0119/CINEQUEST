import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Movie Discovery API using Gemini as the backend
  app.get("/api/movies/trending", async (req, res) => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "List 10 trending movies for 2024-2025 across various genres. For each, provide: title, year, rating (out of 10), duration, genre, a 2-sentence synopsis, and a high-quality descriptive image prompt. Format as JSON array.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                year: { type: Type.STRING },
                rating: { type: Type.NUMBER },
                duration: { type: Type.STRING },
                genre: { type: Type.STRING },
                synopsis: { type: Type.STRING },
                imagePrompt: { type: Type.STRING }
              },
              required: ["title", "year", "rating", "duration", "genre", "synopsis", "imagePrompt"]
            }
          }
        }
      });
      
      const movies = JSON.parse(response.text || "[]").map((m: any, i: number) => ({
        ...m,
        id: m.id || `m-${i}`,
        // Use a high-quality placeholder for now, or real images if I had an API
        poster: `https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=300&h=450&movie=${encodeURIComponent(m.title)}`,
        backdrop: `https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1200&h=600&movie=${encodeURIComponent(m.title)}`
      }));
      
      res.json(movies);
    } catch (error) {
      console.error("Error fetching trending movies:", error);
      res.status(500).json({ error: "Failed to fetch movies" });
    }
  });

  app.post("/api/movies/search", async (req, res) => {
    const { query } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Recommend 8 movies based on this search query: "${query}". For each, provide: title, year, rating (out of 10), duration, genre, a 2-sentence synopsis, and a descriptive image prompt. Format as JSON array.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                year: { type: Type.STRING },
                rating: { type: Type.NUMBER },
                duration: { type: Type.STRING },
                genre: { type: Type.STRING },
                synopsis: { type: Type.STRING },
                imagePrompt: { type: Type.STRING }
              },
              required: ["title", "year", "rating", "duration", "genre", "synopsis", "imagePrompt"]
            }
          }
        }
      });
      
      const movies = JSON.parse(response.text || "[]").map((m: any, i: number) => ({
        ...m,
        id: m.id || `search-${i}`,
        poster: `https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=300&h=450&movie=${encodeURIComponent(m.title)}`,
        backdrop: `https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1200&h=600&movie=${encodeURIComponent(m.title)}`
      }));
      
      res.json(movies);
    } catch (error) {
       console.error("Error searching movies:", error);
       res.status(500).json({ error: "Search failed" });
    }
  });

  app.get("/api/movies/genres", (req, res) => {
    res.json(["Trending", "Action", "Sci-Fi", "Drama", "Comedy", "Horror", "Thriller", "Animation"]);
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
