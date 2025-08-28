// index.test.js
const { detectWithFallback } = require('./index');

// Mock toàn bộ ./models
jest.mock('./models', () => {
  return {
    modelA: jest.fn(),
    modelB: jest.fn(),
    modelC: jest.fn(),
  };
});

const { modelA, modelB, modelC } = require('./models');

describe('detectWithFallback', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('returns result from ModelA if it succeeds', async () => {
    modelA.mockResolvedValue({ model: 'ModelA', confidence: 0.9, result: 'AI' });
    const result = await detectWithFallback('Q1');
    expect(result.model).toBe('ModelA');
  });

  test('falls back to ModelB if ModelA fails', async () => {
    modelA.mockRejectedValue(new Error('fail A'));
    modelB.mockResolvedValue({ model: 'ModelB', confidence: 0.8, result: 'Human' });
    const result = await detectWithFallback('Q2');
    expect(result.model).toBe('ModelB');
  });

  test('falls back to ModelC if A and B fail', async () => {
    modelA.mockRejectedValue(new Error('fail A'));
    modelB.mockRejectedValue(new Error('fail B'));
    modelC.mockResolvedValue({ model: 'ModelC', confidence: 0.7, result: 'AI' });
    const result = await detectWithFallback('Q3');
    expect(result.model).toBe('ModelC');
  });

  test('returns error if all models fail', async () => {
    modelA.mockRejectedValue(new Error('fail A'));
    modelB.mockRejectedValue(new Error('fail B'));
    modelC.mockRejectedValue(new Error('fail C'));
    const result = await detectWithFallback('Q4');
    expect(result.error).toBe('All models failed');
    expect(result.failedModels).toEqual(['ModelA', 'ModelB', 'ModelC']);
  });
});
