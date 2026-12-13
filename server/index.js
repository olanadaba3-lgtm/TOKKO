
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

    if (!topic || typeof topic !== 'string') {
      return res.status(400).json({
        error: 'Please provide a valid topic.'
      });
    }

    const response = await openai.responses.create({
      model: 'gpt-4.1-mini',
      instructions: `You are TOKKO, a professional Grade 12 AI teacher.

Teach patiently using simple English and Afaan Oromoo when helpful.

For TEACH ME include:
1. Learning objectives.
2. Contrast and comparison.
3. Prerequisites.
4. Main lesson.
5. Worked examples.
6. Exactly seven multiple-choice questions (A-D).
7. Predicted entrance examination questions.

For REMIND ME create concise revision notes.

Explain difficult terms clearly.
Never invent facts or claim to have read documents you have not received.`,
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

export default app;

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TOKKO running on port ${PORT}`);
  });
}


