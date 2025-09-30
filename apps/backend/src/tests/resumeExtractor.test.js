const { extractFromFile } = require('../services/resumeExtractor');
const fs = require('fs-extra');
const path = require('path');

describe('resumeExtractor', () => {
  const sampleText = `
    John Doe
    john.doe@example.com
    +1-555-123-4567
    Experienced full stack developer
  `;

  const sampleFile = path.join(__dirname, 'sample.txt');

  beforeAll(async () => {
    await fs.writeFile(sampleFile, sampleText);
  });

  afterAll(async () => {
    await fs.remove(sampleFile);
  });

  it('should extract name, email, and phone from text file', async () => {
    const result = await extractFromFile(sampleFile, 'sample.txt');
    expect(result.name).toBe('John Doe');
    expect(result.email).toBe('john.doe@example.com');
    expect(result.phone).toContain('555');
  });
});
