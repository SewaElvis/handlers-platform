import express from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Google Gen AI client if API key exists
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API route for AI Course Advisor
  app.post('/api/advisor', async (req, res) => {
    try {
      const { prompt, goals, experience } = req.body;

      if (!ai) {
        // Fallback recommendations if API key is not configured
        return res.json({
          recommendation: "Based on your interest, we highly recommend **Professional Photography & Videography** or **Modern Web & Mobile App Development** at Handlers Academy. Both offer hands-on training in Kampala with high employment and freelance demand for 2027!"
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are the expert AI Course Advisor for Handlers Academy in Kampala, Uganda. 
Our courses are:
1. Professional Photography & Videography (Creative, 12 weeks, Hybrid)
2. Content Creation & Social Media Growth (Creative, 8 weeks, In-Person)
3. Advanced AI Use & Prompting (AI, 6 weeks, Online)
4. Modern Web & Mobile App Development (Tech, 16 weeks, Hybrid)
5. Specialized Elderly Home Training & Care (Specialized, 10 weeks, In-Person)

User goals: ${goals || prompt}
User experience: ${experience || 'Beginner'}

Provide a friendly, encouraging, expert recommendation in 2-3 concise paragraphs pointing them to the best Handlers Academy program, package tier (Foundation, Professional, Mastery), and why it fits their 2027 career goals.`
      });

      res.json({ recommendation: response.text });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate AI advice' });
    }
  });

  // Vite middleware for frontend development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  // Serve static files in production
  app.use(express.static(path.resolve(__dirname, 'dist')));

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Handlers Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
