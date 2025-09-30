require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const resumeRoutes = require('./routes/resume');
const aiRoutes = require('./routes/ai');

if (!process.env.GROQ_API_KEY) {
  console.warn("GROQ_API_KEY not found. Backend will run in MOCK mode.");
}

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Routes
app.use('/api/resume', resumeRoutes);
app.use('/api/ai', aiRoutes);

// Health check
app.get('/api/health', (_, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Crisphire backend running on port ${PORT}`);
  if (process.env.GROQ_API_KEY) {
    console.log("Using Groq API for AI features");
  } else {
    console.log("No GROQ_API_KEY provided → running in MOCK mode");
  }
});
