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

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;
  const advisorRequestWindows = new Map<string, { count: number; resetAt: number }>();

  app.post('/api/advisor', async (req, res) => {
    const { prompt, goals, experience, history } = req.body ?? {};
    const userGoals = typeof goals === 'string'
      ? goals.trim()
      : typeof prompt === 'string'
        ? prompt.trim()
        : '';

    if (!userGoals) {
      return res.status(400).json({ error: 'Tell the assistant what you would like to learn.' });
    }

    if (userGoals.length > 1500) {
      return res.status(400).json({ error: 'Keep your question under 1,500 characters.' });
    }

    if (!ai) {
      return res.status(503).json({ error: 'The AI assistant is not configured. Please try again later.' });
    }

    const now = Date.now();
    const clientId = req.ip || req.socket.remoteAddress || 'unknown';
    const requestWindow = advisorRequestWindows.get(clientId);

    if (requestWindow && requestWindow.resetAt > now && requestWindow.count >= 10) {
      return res.status(429).json({ error: 'Please wait a few minutes before asking the assistant again.' });
    }

    if (!requestWindow || requestWindow.resetAt <= now) {
      advisorRequestWindows.set(clientId, { count: 1, resetAt: now + 10 * 60 * 1000 });
    } else {
      requestWindow.count += 1;
    }

    if (advisorRequestWindows.size > 500) {
      for (const [key, window] of advisorRequestWindows) {
        if (window.resetAt <= now) advisorRequestWindows.delete(key);
      }
    }

    const validExperienceLevels = new Set([
      'Complete Beginner',
      'Some Experience',
      'Intermediate',
      'Advanced Professional'
    ]);
    const userExperience = typeof experience === 'string' && validExperienceLevels.has(experience)
      ? experience
      : 'Complete Beginner';
    const conversationHistory = Array.isArray(history)
      ? history.slice(-8).flatMap((message: unknown) => {
        if (typeof message !== 'object' || message === null) return [];

        const entry = message as Record<string, unknown>;
        if (
          (entry.role !== 'user' && entry.role !== 'assistant')
          || typeof entry.content !== 'string'
        ) {
          return [];
        }

        return [`${entry.role === 'user' ? 'Learner' : 'Assistant'}: ${entry.content.slice(0, 1500)}`];
      }).join('\n')
      : '';

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are the friendly Handlers Academy assistant for the platform in Kazo, Wakiso, Uganda.

Platform overview:
- Home introduces the academy, current intake, and featured programs.
- Programs lists the academy's available training courses and course details.
- About introduces the academy and its faculty.
- Enroll is where a learner submits an application.
- Staff reviews applications; learners can check application status in the Student Portal.
- Contact & Location provides contact information and the Kazo, Wakiso location.
- The Student Portal is for learners to sign in and follow their application.

Available programs:
- Professional Photography & Videography (12 weeks, hybrid)
- Content Creation & Social Media Growth (8 weeks, in-person)
- Modern Web & Mobile App Development (16 weeks, hybrid)
- Home Adulthood Digital Training (6 weeks, flexible home visits or online)
- General Microsoft Applications Training (6 weeks, hybrid)
- Digital Marketing Skills & Public Speaking (8 weeks, in-person)
- Advanced AI Daily Use & Prompting (6 weeks, hybrid)

Answer questions about the platform, academy, enrollment, and programs using this overview. When asked for course guidance, give practical advice based on the learner's goals and experience. If more detail is needed, ask one clear follow-up question. Do not invent fees, schedules, or guarantees; direct learners to Contact & Location for details that are not listed.
Keep replies concise, warm, and useful. The chat has already greeted the learner, so do not repeat the greeting in every reply.

Recent conversation:
${conversationHistory || '(No previous messages.)'}

Current learner message: ${userGoals}
Experience level: ${userExperience}

If the learner asks for more details or advice, explain the relevant next steps. Recommend only from the listed programs and do not invent course details.`
      });

      const recommendation = response.text?.trim();
      if (!recommendation) {
        return res.status(502).json({ error: 'The assistant returned an empty response. Please try again.' });
      }

      return res.json({ recommendation });
    } catch (error) {
      console.error('AI advisor request failed.', error instanceof Error ? error.message : 'Unknown error');
      return res.status(502).json({ error: 'The assistant could not respond right now. Please try again.' });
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

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`Handlers Academy server running on http://localhost:${PORT}`);
  });
}

startServer();
