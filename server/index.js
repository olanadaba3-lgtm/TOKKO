
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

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

    if (!topic) {
      return res.status(400).json({
        error: 'Please provide a topic.'
      });
    }

    const response = await openai.responses.create({
      model: 'gpt-4.1-mini',
      instructions: `You are TOKKO, a professional Grade 12 AI teacher.
Teach using simple English and Afaan Oromoo when helpful.

TEACH ME:
A. Learning objectives.
B. Contrast and comparison.
C. Prerequisites.
D. Main lesson.
E. Worked examples.
F. Exactly seven MCQs.
G. Predicted entrance examination questions.

REMIND ME:
Generate concise, organized revision notes.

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

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`TOKKO server running on port ${PORT}`);
});
