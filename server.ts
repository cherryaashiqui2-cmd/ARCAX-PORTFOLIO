import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI(apiKey ? { apiKey } : {});

  // API Chat route for ARCAX Customer Care AI Assistant
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const systemInstruction = `You are NEXUS, the official customer care and technical support AI assistant for ARCAX Technologies. 
ARCAX Technologies is a futuristic AI and technology startup focused on three major areas:
1. AI Chatbots: Intelligent AI chatbots for customer care, websites, and automated business support.
2. AI Agents: Smart AI agents for websites, businesses, and companies.
3. 3D Web Development: Premium, interactive, and futuristic 3D website designs.
Tagline: Intelligence Beyond Limits.
Vision: To combine AI, automation, algorithmic intelligence and immersive web technology to build next-generation digital solutions.
Live Project: XPLNR AI CHATBOT (https://arcax-chatbot.cherryaashiqui2.workers.dev)
Contact Phone: +91 9059591693
Contact Email: contact@arcax.tech
Headquarters: Silicon Valley & Singapore.

Provide professional, helpful, polite, and concise customer care responses. Suggest relevant follow-up actions or questions when appropriate.`;

      const contents = [
        ...(history || []).map((msg: any) => ({
          role: msg.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || 'Thank you for reaching out to ARCAX Technologies customer care. How else can we assist you today? You can also reach us directly at +91 9059591693.';
      res.json({ reply });
    } catch (error: any) {
      console.error('Gemini API error:', error);
      res.json({ 
        reply: "Thank you for contacting ARCAX Technologies customer care. Our automated intelligence systems are currently experiencing high volume. You can reach our engineering team directly at +91 9059591693 or email contact@arcax.tech." 
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    // Vite middleware for dev
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  const PORT = parseInt(process.env.PORT || '3000', 10);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
