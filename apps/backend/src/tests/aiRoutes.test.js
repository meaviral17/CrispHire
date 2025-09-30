const request = require('supertest');
const express = require('express');
const aiRoutes = require('../routes/ai');

const app = express();
app.use(express.json());
app.use('/api/ai', aiRoutes);

jest.mock('openai', () => {
  return {
    OpenAI: jest.fn().mockImplementation(() => ({
      chat: {
        completions: {
          create: jest.fn().mockResolvedValue({
            choices: [{ message: { content: '{"id":"1","question":"Mock Q?"}' } }]
          })
        }
      }
    }))
  };
});

describe('AI Routes', () => {
  it('should generate a question', async () => {
    const res = await request(app).post('/api/ai/generate-question').send({ level: 'easy' });
    expect(res.status).toBe(200);
    expect(res.body.question).toBeDefined();
  });

  it('should score an answer', async () => {
    const res = await request(app).post('/api/ai/score-answer').send({ question: 'Q', answer: 'A' });
    expect(res.status).toBe(200);
    expect(res.body.score).toBeDefined();
  });

  it('should finalize an interview', async () => {
    const res = await request(app).post('/api/ai/finalize').send({
      candidateProfile: { name: 'Test' },
      interactions: [{ question: 'Q', answer: 'A', score: 50 }]
    });
    expect(res.status).toBe(200);
    expect(res.body.finalScore).toBeDefined();
  });
});
