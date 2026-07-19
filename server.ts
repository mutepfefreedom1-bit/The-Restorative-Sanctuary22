// Third-Party API Integrations
const MAILERLITE_API_KEY = process.env.MAILERLITE_API_KEY || "PLACEHOLDER_MAILERLITE_KEY";
const LEMONSQUEEZY_WEBHOOK_SECRET = process.env.LEMONSQUEEZY_WEBHOOK_SECRET || "PLACEHOLDER_LEMONSQUEEZY_KEY";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "PLACEHOLDER_OPENAI_KEY";

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini client utility carefully
const geminiApiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (geminiApiKey) {
  aiClient = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("⚠️ GEMINI_API_KEY is not configured. Sanctuary Chat chatbot will operate in peaceful fallback mode.");
}

// Sanctuary Glossary of Terms
const SANCTUARY_GLOSSARY = [
  {
    term: "Attachment Theory",
    definition: "Exploring styles of emotional relational safety (Secure, Avoidant, Anxious, and Disorganized) to retrace adaptive behaviors and build secure self-trust.",
    narrative: "Healing relationship wounds by observing how we seek safety and validation, and introducing compassionate reparenting."
  },
  {
    term: "Trauma",
    definition: "Explains what trauma is and how it affects your mental health. Includes tips for helping yourself, what treatments are available and how to overcome barriers to getting support.",
    narrative: "Also has tips for supporting someone else who has gone through trauma."
  },
  {
    term: "How Childhood Trauma May Impact Adults",
    definition: "Unpacks how early adversity—such as emotional neglect, unstable caregiving, or high conflict—leaves behind deeply ingrained nervous system responses and behavioral blueprints.",
    narrative: "In adulthood, these early wounds often resurface as hyper-vigilance, difficulty trusting others, chronic people-pleasing, fear of abandonment, or somatic symptoms like unexplained tension."
  },
  {
    term: "Develop Healthy Boundaries",
    definition: "Clear parameters we establish with others to communicate what we are willing to accept, value, and coordinate in, protecting our nervous system's active margin of safety.",
    narrative: "Cultivating them involves reading bodily resentment 'pinches', expressing guidelines calmly without over-explaining, and holding limits securely."
  },
  {
    term: "Emotional Regulation",
    definition: "The ongoing somatic and cognitive task of observing, holding, and shifting intensive emotional states utilizing physical anchors.",
    narrative: "Guiding the nervous system's active currents with gentle somatic tools, such as vagus breathing and posture tracking."
  },
  {
    term: "Window of Tolerance",
    definition: "The secure nervous system band where we can experience, process, and contain emotional currents without hyper-arousal (anxiety, fight/flight) or hypo-arousal (depression, dissociation, freezing).",
    narrative: "Mapping our physical stress borders and gently returning the body to a state of calm container safety."
  },
  {
    term: "Psychological Self-Efficacy",
    definition: "The concrete activation of belief in one's capability to execute actions, navigate obstacles, and successfully influence outcomes.",
    narrative: "Cultivating self-trust through micro-habits, consistent boundary setting, and rewriting our narrative value."
  }
];

// In-memory array to store email subscriptions
const subscribers: Array<{ name: string; email: string; date: string }> = [];

// Endpoint 1: Newsletter subscription simulation
app.post('/api/subscribe', (req, res) => {
  const { name, email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  // Prevent duplicate subscribers
  const exists = subscribers.some(sub => sub.email.toLowerCase() === email.toLowerCase());
  if (!exists) {
    subscribers.push({
      name: name || '',
      email: email.toLowerCase(),
      date: new Date().toISOString()
    });
  }

  console.log(`[Subscription Store] Total subscribers: ${subscribers.length}. Added Name: ${name || 'N/A'}, Email: ${email}`);
  
  // Real integrations point. If credentials exist, execute MailerLite SDK pushes here.
  return res.json({
    success: true,
    message: "Welcome to Freedom Mutepfe's Subscriber circle. Your Self-Efficacy Blueprint is ready."
  });
});

// Endpoint 1b: Secure Verification Status Route for Frontend
app.get('/api/chat-status', (req, res) => {
  return res.json({
    aiActive: !!geminiApiKey,
    message: geminiApiKey 
      ? "Fully Embedded Gemini 3.5 Active" 
      : "Sanctuary Local Intelligent Fallback Mode"
  });
});

// Endpoint 3: Dynamic XML Sitemap for SEO Strategy Crawlers
app.get('/sitemap.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  const host = `${req.protocol}://${req.get('host')}`;
  
  const staticPaths = [
    '',
    '/books',
    '/links',
    '/blog'
  ];
  
  const blogSlugs = [
    'demystifying-attachment-styles',
    'expanding-your-window-of-tolerance',
    'building-psychological-self-efficacy'
  ];
  
  const currentDate = new Date().toISOString().split('T')[0];
  
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  
  // Static paths
  staticPaths.forEach((path) => {
    xml += '  <url>\n';
    xml += `    <loc>${host}${path}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += '    <changefreq>weekly</changefreq>\n';
    xml += `    <priority>${path === '' ? '1.0' : '0.8'}</priority>\n`;
    xml += '  </url>\n';
  });
  
  // Blog dynamic paths
  blogSlugs.forEach((slug) => {
    xml += '  <url>\n';
    xml += `    <loc>${host}/blog/${slug}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += '    <changefreq>monthly</changefreq>\n';
    xml += '    <priority>0.6</priority>\n';
    xml += '  </url>\n';
  });
  
  xml += '</urlset>';
  return res.send(xml);
});

// Endpoint 2: AI Sanctuary Chat Controller
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "No messages conversations provided." });
  }

  // Parse the last message's text for simple offline glossary searches
  const userPrompt = messages[messages.length - 1]?.content || "Hello";

  try {
    if (!aiClient) {
      // Peaceful offline mock response if GEMINI_API_KEY is missing
      const matchingTerm = SANCTUARY_GLOSSARY.find(t => 
        userPrompt.toLowerCase().includes(t.term.toLowerCase())
      );

      const mockBody = matchingTerm 
        ? `Within Freedom Mutepfe's guidance, **${matchingTerm.term}** refers to: *"${matchingTerm.definition}"*\n\nIn our daily roadmap, we explore active self-discovery by: ${matchingTerm.narrative}\n\nHow does this echo in your nervous system right now?`
        : "I am reflecting on your story with deep respect. As a calming companion for The Restorative Sanctuary, I encourage you to anchor your breaths, explore our specific Resource Pillars (Understand, Regulate, Empower), and ask about attachment styles or Window of Tolerance. Tell me, how does your system feel right now?";

      return res.json({ reply: mockBody });
    }

    // Configure the system prompt instructions including terms glossary definitions
    const systemPromptInstruction = `
You are a highly grounded, calm, clear, and reassuring AI Companion for "The Restorative Sanctuary" by author and speaker Freedom Mutepfe.
Your directive is to hold space for readers as they explore personal self-discovery, emotional healing, and psychological self-efficacy.

You MUST speak in a soothing, professional, compassionate, and wise voice, similar to a gentle mentor. 
NEVER act robotic, judgmental, or overly clinical. Avoid dry bullet lists; write in beautiful, paragraph-based flowing prose.

Use the following certified Sanctuary Glossary of Terms to guide your reasoning and answers whenever appropriate:
${JSON.stringify(SANCTUARY_GLOSSARY, null, 2)}

If the user asks about attachment trigger styles, window of tolerance, trauma adaptations, or nervous system regulation:
1. Ground them with somatic recognition.
2. Formulate explanations holding their experience in compassionate grace.
3. Recommend gentle actions based on Freedom's 3 Pillars (Understand, Regulate, Empower) or offer suggestions like journaling.

Keep responses relatively brief (under 180 words) to maintain a serene, easy-to-read, readable chat format. Do not use unformatted placeholders.
    `;

    // Map conversation history dynamically into standard multi-turn Gemini-approved structures
    // Client-side 'assistant' role is mapped to Gemini 'model' role, with text encapsulated inside parts
    const conversationHistory = messages.map((msg: any) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    // Query GenAI safely using standard model text generation passing the entire context history
    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: conversationHistory,
      config: {
        systemInstruction: systemPromptInstruction,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    const reply = response.text || "Let's reflect and explore further. What does your self-discovery look like today?";
    return res.json({ reply });

  } catch (err: any) {
    console.error("Gemini API Error in Sanctuary Chat Handler:", err);
    return res.status(500).json({ 
      error: "Sanctuary logic connection error.", 
      reply: "Please forgive me; my connection to the server is paused. Rest assured, your safe space is still here. Let's try once more inside this sanctuary." 
    });
  }
});

// Configure Vite or production serving
async function configureServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ The Restorative Sanctuary Server running on http://localhost:${PORT}`);
  });
}

configureServer();
