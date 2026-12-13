
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    application: 'TOKKO'
  });
});

app.post('/api/teach', async (req, res) => {
  try {
    const { topic, mode } = req.body;

    if (!topic || typeof topic !== 'string') {
      return res.status(400).json({
        error: 'Please provide a valid topic.'
      });
    }

    const response = await openai.responses.create({
      model: 'gpt-4.1-mini',
      instructions: `You are TOKKO, a professional Grade 12 AI teacher.
Teach using simple English and Afaan Oromoo when helpful.

TEACH ME:
Include objectives, contrast, prerequisites, main lesson,
worked examples and exactly seven MCQs.

REMIND ME:
Create concise revision notes.

Explain difficult terms and never invent facts.`,
      input: `Mode: ${mode || 'TEACH ME'}
Topic: ${topic}`
    });

    res.json({
      answer: response.output_text
    });

  } catch (error) {
    console.error('AI error:', error.message);

    res.status(500).json({
      error: 'AI service is temporarily unavailable.'
    });
  }
});

const distPath = path.join(__dirname, '../dist');

app.use(express.static(distPath));

app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`TOKKO running on port ${PORT}`);
});
