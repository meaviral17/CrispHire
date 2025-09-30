import axios from 'axios';

const base =
  (import.meta as any).env?.VITE_API_BASE || 'http://localhost:4000';

// ✅ Upload Resume
export async function uploadResume(file: File) {
  try {
    const form = new FormData();
    form.append('file', file);
    const res = await axios.post(`${base}/api/resume/upload`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data || {};
  } catch (err) {
    console.error('uploadResume error:', err);
    return {}; // fallback
  }
}

// ✅ Generate all questions
export async function generateQuestions() {
  try {
    const res = await axios.post(`${base}/api/ai/generate-questions`, {});
    return res.data || { questions: [] };
  } catch (err) {
    console.error('generateQuestions error:', err);
    return { questions: [] };
  }
}

// ✅ Finalize Candidate (batch scoring)
export async function finalizeCandidate(profile: any, interactions: any[]) {
  try {
    const res = await axios.post(`${base}/api/ai/finalize`, {
      candidateProfile: profile,
      interactions,
    });
    return res.data || { finalScore: 60, summary: 'Mock summary', results: [] };
  } catch (err) {
    console.error('finalizeCandidate error:', err);
    return { finalScore: 60, summary: 'Mock summary', results: [] };
  }
}
