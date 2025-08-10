import { Router } from 'express';
import openaiProvider from '../providers/openaiProvider';

export const codeAnalysisRouter = Router();

interface CodeAnalysisRequest {
  code: string;
  language: string;
  analysisType: 'review' | 'explain' | 'optimize' | 'debug' | 'test' | 'refactor';
  context?: string;
  model?: string;
}

const analysisPrompts = {
  review: `Please review this code and provide feedback on:
- Code quality and best practices
- Potential bugs or issues
- Performance considerations
- Security concerns
- Suggestions for improvement`,

  explain: `Please explain this code in detail:
- What does this code do?
- How does it work?
- Key concepts and patterns used
- Any complex logic explained simply`,

  optimize: `Please analyze this code for optimization opportunities:
- Performance improvements
- Memory usage optimization
- Algorithm efficiency
- Code structure improvements`,

  debug: `Please help debug this code:
- Identify potential bugs
- Common error patterns
- Edge cases that might cause issues
- Debugging strategies`,

  test: `Please help create tests for this code:
- Suggest test cases
- Edge cases to test
- Mock requirements
- Testing strategy`,

  refactor: `Please suggest refactoring improvements:
- Code structure improvements
- Design pattern applications
- Readability enhancements
- Maintainability improvements`
};

codeAnalysisRouter.post('/analyze', async (req, res) => {
  try {
    const { code, language, analysisType, context, model }: CodeAnalysisRequest = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    if (!analysisType || !analysisPrompts[analysisType]) {
      return res.status(400).json({ 
        error: 'Invalid analysis type',
        validTypes: Object.keys(analysisPrompts)
      });
    }

    const selectedModel = model || 'gpt-3.5-turbo';
    const basePrompt = analysisPrompts[analysisType];

    let fullPrompt = `${basePrompt}\n\nLanguage: ${language || 'Unknown'}\n\nCode:\n\`\`\`${language || ''}\n${code}\n\`\`\``;

    if (context) {
      fullPrompt += `\n\nAdditional Context:\n${context}`;
    }

    const provider = openaiProvider(selectedModel);
    const analysis = await provider.complete(fullPrompt);

    res.json({
      analysis,
      analysisType,
      language,
      model: selectedModel,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Code analysis error:', error);
    res.status(500).json({
      error: 'Failed to analyze code',
      message: error.message
    });
  }
});

codeAnalysisRouter.post('/generate', async (req, res) => {
  try {
    const { description, language, type, context, model } = req.body;

    if (!description) {
      return res.status(400).json({ error: 'Description is required' });
    }

    const selectedModel = model || 'gpt-3.5-turbo';
    const codeType = type || 'function';

    let prompt = `Generate ${language || 'code'} ${codeType} based on this description:\n${description}`;

    if (language) {
      prompt += `\n\nLanguage: ${language}`;
    }

    if (context) {
      prompt += `\n\nContext: ${context}`;
    }

    prompt += `\n\nPlease provide:
1. Clean, well-commented code
2. Brief explanation of the implementation
3. Usage example if applicable`;

    const provider = openaiProvider(selectedModel);
    const generatedCode = await provider.complete(prompt);

    res.json({
      code: generatedCode,
      description,
      language,
      type: codeType,
      model: selectedModel,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Code generation error:', error);
    res.status(500).json({
      error: 'Failed to generate code',
      message: error.message
    });
  }
});