const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const axios = require('axios');

// Check if Groq key is set
const hasGroq = !!process.env.GROQ_API_KEY;
if (hasGroq) {
  console.log("Using Groq API for AI features");
} else {
  console.log("⚠️ No GROQ_API_KEY found – using MOCK AI responses");
}

// Helper for Groq API calls
async function groqChat(prompt) {
  if (!hasGroq) return null;

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "meta-llama/llama-4-maverick-17b-128e-instruct",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.6,
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.choices[0].message.content.trim();
  } catch (err) {
    console.error("Groq API call failed:", err.response?.data || err.message);
    return null;
  }
}

// ------------------- ROUTES ------------------- //

// ✅ Generate ALL questions at once
router.post('/generate-questions', async (req, res) => {
  const { role = 'Full Stack (React/Node)' } = req.body;

  let text = null;
  if (hasGroq) {
    const prompt = `Generate 6 interview questions (2 easy, 2 medium, 2 hard) for a ${role} role.
Return JSON: {"questions":[{"id":"...","question":"...","level":"easy|medium|hard"}]}`;
    text = await groqChat(prompt);
  }

  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!data) {
    data = {
      questions: Array.from({ length: 6 }, (_, idx) => ({
        id: uuidv4(),
        question: `[MOCK Q${idx + 1}] Explain something in React.`,
        level: idx < 2 ? 'easy' : idx < 4 ? 'medium' : 'hard',
      })),
    };
  }

  res.json({ ok: true, ...data });
});

// ✅ Finalize Candidate with batch scoring
router.post('/finalize', async (req, res) => {
  const { candidateProfile, interactions } = req.body;

  let text = null;
  if (hasGroq) {
    const prompt = `Evaluate each answer and give feedback + score (0–100). Then compute final score.
Candidate: ${JSON.stringify(candidateProfile)}
Interactions: ${JSON.stringify(interactions)}
Return JSON: {
  "results":[{"id":"...","score":..,"feedback":"..."}],
  "finalScore":..,
  "summary":"..."
}`;
    text = await groqChat(prompt);
  }

  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!data) {
    data = {
      results: interactions.map((i) => ({
        id: i.id,
        score: Math.floor(Math.random() * 40) + 60,
        feedback: "Mock feedback: good attempt.",
      })),
      finalScore: Math.floor(Math.random() * 40) + 60,
      summary: "Mock summary: Candidate completed interview with mixed performance.",
    };
  }

  res.json({ ok: true, ...data });
});

module.exports = router;
