// index.js
const express = require('express');
const app = express();
const { modelA, modelB, modelC } = require('./models');

// Hardcoded question list
const QUESTIONS = [
  'Tell me about yourself',
  'Why this company?',
  'Greatest weakness?',
  'Describe a challenge you solved',
  'Where do you see yourself in 5 years?',
];

function getQuestionListFromQuery(q) {
  if (q && String(q).trim().length > 0) {
    return [String(q)];
  }
  return QUESTIONS;
}

async function detectWithFallback(question) {
  const start = Date.now();
  const failedModels = [];

  try {
    const r = await modelA();
    return { question, ...r, timeTaken: Date.now() - start };
  } catch (e) {
    failedModels.push('ModelA');
    console.warn(`[fallback] "${question}": ${e.message}`);
  }

  try {
    const r = await modelB();
    return { question, ...r, timeTaken: Date.now() - start };
  } catch (e) {
    failedModels.push('ModelB');
    console.warn(`[fallback] "${question}": ${e.message}`);
  }

  try {
    const r = await modelC();
    return { question, ...r, timeTaken: Date.now() - start };
  } catch (e) {
    failedModels.push('ModelC');
    console.warn(`[fallback] "${question}": ${e.message}`);
  }

  return {
    question,
    error: 'All models failed',
    failedModels,
    timeTaken: Date.now() - start,
  };
}

app.get('/', (_req, res) =>
  res.type('text').send('AI Detection Results API is running. Try GET /results')
);

app.get('/results', async (req, res) => {
  const list = getQuestionListFromQuery(req.query.question);
  const results = await Promise.all(list.map(detectWithFallback));
  res.json(results);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

module.exports = { detectWithFallback }; // export để test
