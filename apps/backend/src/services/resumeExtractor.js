const fs = require('fs-extra');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

// Simple regex-based field extraction
function guessFields(text) {
  const name = text.split(/\n/).find(line => line && !line.includes('@') && !/\d/.test(line)) || null;
  const email = (text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/) || [])[0];
  const phone = (text.match(/(\+?\d{1,3}[\s-]?)?\d[\d\s-]{6,}\d/) || [])[0];
  return { name, email, phone, rawText: text };
}

async function extractFromFile(path, originalName) {
  let text = '';

  if (originalName.toLowerCase().endsWith('.pdf')) {
    const dataBuffer = await fs.readFile(path);
    const parsed = await pdfParse(dataBuffer);
    text = parsed.text;
  } else if (originalName.toLowerCase().endsWith('.docx')) {
    const result = await mammoth.extractRawText({ path });
    text = result.value;
  } else {
    text = await fs.readFile(path, 'utf8');
  }

  return guessFields(text);
}

module.exports = { extractFromFile };
