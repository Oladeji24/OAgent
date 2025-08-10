import { Router } from 'express';

export const modelsRouter = Router();

const availableModels = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    description: 'Most capable model, best for complex reasoning',
    maxTokens: 8192,
    costPer1kTokens: 0.03
  },
  {
    id: 'gpt-4-turbo-preview',
    name: 'GPT-4 Turbo',
    description: 'Latest GPT-4 model with improved performance',
    maxTokens: 128000,
    costPer1kTokens: 0.01
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    description: 'Fast and efficient for most tasks',
    maxTokens: 4096,
    costPer1kTokens: 0.002
  },
  {
    id: 'gpt-3.5-turbo-16k',
    name: 'GPT-3.5 Turbo 16K',
    description: 'Extended context version of GPT-3.5',
    maxTokens: 16384,
    costPer1kTokens: 0.004
  }
];

modelsRouter.get('/models', (req, res) => {
  try {
    const hasApiKey = !!process.env.OPENAI_API_KEY;
    
    if (!hasApiKey) {
      // Return mock models when no API key is configured
      return res.json({
        models: ['mock-gpt-3.5-turbo', 'mock-gpt-4'],
        available: availableModels.map(model => ({
          ...model,
          id: `mock-${model.id}`,
          name: `Mock ${model.name}`,
          description: `${model.description} (Mock Mode - No API Key)`
        })),
        mockMode: true,
        message: 'Running in mock mode. Configure OPENAI_API_KEY for real completions.'
      });
    }

    res.json({
      models: availableModels.map(model => model.id),
      available: availableModels,
      mockMode: false,
      message: 'OpenAI API configured and ready.'
    });

  } catch (error: any) {
    console.error('Models error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch models',
      message: error.message 
    });
  }
});

modelsRouter.get('/models/:modelId', (req, res) => {
  try {
    const { modelId } = req.params;
    const model = availableModels.find(m => m.id === modelId);
    
    if (!model) {
      return res.status(404).json({ error: 'Model not found' });
    }

    res.json(model);

  } catch (error: any) {
    console.error('Model details error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch model details',
      message: error.message 
    });
  }
});