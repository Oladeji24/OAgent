import { Router } from 'express';
import openaiProvider from '../providers/openaiProvider';

export const completionRouter = Router();

completionRouter.post('/completions', async (req, res) => {
  try {
    const { model, prompt, context } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Default to gpt-3.5-turbo if no model specified
    const selectedModel = model || 'gpt-3.5-turbo';
    
    // Create enhanced prompt with context if provided
    let enhancedPrompt = prompt;
    if (context) {
      enhancedPrompt = `Context:\n${context}\n\nUser Request:\n${prompt}`;
    }

    const provider = openaiProvider(selectedModel);
    const completion = await provider.complete(enhancedPrompt);

    res.json({ 
      completion,
      model: selectedModel,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Completion error:', error);
    res.status(500).json({ 
      error: 'Failed to generate completion',
      message: error.message 
    });
  }
});

completionRouter.post('/chat', async (req, res) => {
  try {
    const { messages, model, context } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const selectedModel = model || 'gpt-3.5-turbo';
    
    // Add system message with context if provided
    let enhancedMessages = [...messages];
    if (context) {
      enhancedMessages.unshift({
        role: 'system',
        content: `You are a helpful code assistant. Here's the current code context:\n${context}`
      });
    }

    const provider = openaiProvider(selectedModel);
    
    // Convert messages to a single prompt for the provider
    const prompt = enhancedMessages
      .map(msg => `${msg.role}: ${msg.content}`)
      .join('\n\n');

    const completion = await provider.complete(prompt);

    res.json({ 
      completion,
      model: selectedModel,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to process chat',
      message: error.message 
    });
  }
});