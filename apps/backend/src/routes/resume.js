// apps/backend/src/routes/resume.js
const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// very naive regex-based extractors
function extractFields(text) {
  const nameMatch = text.match(/Name[:\-]?\s*([A-Za-z ]+)/i);
  const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\d{10}/);

  return {
    name: nameMatch ? nameMatch[1].trim() : '',
    email: emailMatch ? emailMatch[0] : '',
    phone: phoneMatch ? phoneMatch[0] : '',
  };
}

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'No file uploaded' });

    let text = '';
    if (file.mimetype === 'application/pdf') {
      const data = await pdfParse(file.buffer);
      text = data.text;
    } else if (
      file.mimetype ===
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.originalname.toLowerCase().endsWith('.docx')
    ) {
      const data = await mammoth.extractRawText({ buffer: file.buffer });
      text = data.value;
    } else {
      return res.status(400).json({ error: 'Unsupported file type' });
    }

    const { name, email, phone } = extractFields(text);
    return res.json({ name, email, phone });
  } catch (e) {
    console.error('Resume parse error:', e);
    res.status(500).json({ error: 'Failed to parse resume' });
  }
});

module.exports = router;
