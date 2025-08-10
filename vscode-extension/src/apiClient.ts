import * as vscode from "vscode";

function getApiUrl(): string {
  const config = vscode.workspace.getConfiguration('oagent');
  return config.get<string>('apiUrl', 'http://localhost:3000/api');
}

function getDefaultModel(): string {
  const config = vscode.workspace.getConfiguration('oagent');
  return config.get<string>('defaultModel', 'gpt-3.5-turbo');
}

export async function getCompletion(model: string, prompt: string, context?: string) {
  try {
    const apiUrl = getApiUrl();
    const resp = await fetch(`${apiUrl}/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, prompt, context })
    });
    
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}: ${resp.statusText}`);
    }
    
    const data = await resp.json();
    return data.completion || "[No completion returned]";
  } catch (err: any) {
    console.error('API Error:', err);
    vscode.window.showErrorMessage(`OAgent API error: ${err.message}`);
    return "[Error fetching completion]";
  }
}

export async function getModels() {
  try {
    const apiUrl = getApiUrl();
    const resp = await fetch(`${apiUrl}/models`);
    
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}: ${resp.statusText}`);
    }
    
    const data = await resp.json();
    return data.models || [];
  } catch (err: any) {
    console.error('Models API Error:', err);
    return [getDefaultModel()]; // Fallback to default model
  }
}

export async function analyzeCodeWithAPI(
  code: string, 
  language: string, 
  analysisType: 'review' | 'explain' | 'optimize' | 'debug' | 'test' | 'refactor',
  context?: string
) {
  try {
    const apiUrl = getApiUrl();
    const model = getDefaultModel();
    
    const resp = await fetch(`${apiUrl}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        code, 
        language, 
        analysisType, 
        context,
        model 
      })
    });
    
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}: ${resp.statusText}`);
    }
    
    const data = await resp.json();
    return data;
  } catch (err: any) {
    console.error('Code Analysis API Error:', err);
    throw new Error(`Failed to analyze code: ${err.message}`);
  }
}

export async function generateCodeWithAPI(
  description: string,
  language: string,
  type: string = 'function',
  context?: string
) {
  try {
    const apiUrl = getApiUrl();
    const model = getDefaultModel();
    
    const resp = await fetch(`${apiUrl}/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        description, 
        language, 
        type,
        context,
        model 
      })
    });
    
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}: ${resp.statusText}`);
    }
    
    const data = await resp.json();
    return data;
  } catch (err: any) {
    console.error('Code Generation API Error:', err);
    throw new Error(`Failed to generate code: ${err.message}`);
  }
}

export async function chatWithAPI(messages: any[], context?: string) {
  try {
    const apiUrl = getApiUrl();
    const model = getDefaultModel();
    
    const resp = await fetch(`${apiUrl}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        messages, 
        context,
        model 
      })
    });
    
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}: ${resp.statusText}`);
    }
    
    const data = await resp.json();
    return data.completion || "[No response returned]";
  } catch (err: any) {
    console.error('Chat API Error:', err);
    throw new Error(`Failed to process chat: ${err.message}`);
  }
}