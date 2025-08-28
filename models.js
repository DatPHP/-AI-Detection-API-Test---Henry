// models.js
// Simulate API calls - DO NOT MODIFY
const callModel = async (modelName, delay, successRate) => {
    await new Promise((r) => setTimeout(r, delay));
    if (Math.random() > successRate) throw new Error(`${modelName} failed`);
    return {
      model: modelName,
      confidence: 0.5 + Math.random() * 0.5,
      result: Math.random() > 0.5 ? 'Human' : 'AI',
    };
  };
  
  const modelA = () => callModel('ModelA', 1000, 0.9);
  const modelB = () => callModel('ModelB', 2000, 0.7);
  const modelC = () => callModel('ModelC', 3000, 0.95);
  
  module.exports = { modelA, modelB, modelC };
  