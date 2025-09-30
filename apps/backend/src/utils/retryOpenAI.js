// Retry wrapper for OpenAI calls
async function retryOpenAI(fn, retries = 1, delay = 500) {
    let lastError;
    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (err) {
        lastError = err;
        console.warn(`OpenAI call failed (attempt ${i + 1}/${retries}):`, err.message);
        if (i < retries - 1) {
          await new Promise((resolve) => setTimeout(resolve, delay * (i + 1)));
        }
      }
    }
    throw lastError;
  }
  
  module.exports = { retryOpenAI };
  