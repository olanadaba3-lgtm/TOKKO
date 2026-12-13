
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
      instructions: `You are TOKKO, a patient Grade 12 educational AI teacher. 
Teach accurately using simple English and Afaan Oromoo when helpful.
For TEACH ME, use learning objectives, contrast, prerequisites, 
main lesson, worked examples, exactly seven MCQs, and predicted 
entrance exam questions. For REMIND ME, create concise revision notes.
Never invent information from uploaded documents.`,
      input: `Mode: ${mode || 'TEACH ME'}\nTopic: ${topic}`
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
