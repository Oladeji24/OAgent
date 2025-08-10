import * as vscode from 'vscode';
import { analyzeCodeWithAPI, generateCodeWithAPI } from './apiClient';

export async function analyzeCode() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showErrorMessage('No active editor found');
    return;
  }

  const selection = editor.selection;
  if (selection.isEmpty) {
    vscode.window.showErrorMessage('Please select some code to analyze');
    return;
  }

  const selectedText = editor.document.getText(selection);
  const language = editor.document.languageId;
  
  try {
    vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Analyzing code...",
      cancellable: false
    }, async () => {
      const context = getCodeContext(editor, selection);
      const result = await analyzeCodeWithAPI(selectedText, language, 'review', context);
      
      // Show result in a new document
      const doc = await vscode.workspace.openTextDocument({
        content: `# Code Analysis Result\n\n## Original Code\n\`\`\`${language}\n${selectedText}\n\`\`\`\n\n## Analysis\n${result.analysis}`,
        language: 'markdown'
      });
      await vscode.window.showTextDocument(doc);
    });
  } catch (error: any) {
    vscode.window.showErrorMessage(`Analysis failed: ${error.message}`);
  }
}

export async function explainCode() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showErrorMessage('No active editor found');
    return;
  }

  const selection = editor.selection;
  if (selection.isEmpty) {
    vscode.window.showErrorMessage('Please select some code to explain');
    return;
  }

  const selectedText = editor.document.getText(selection);
  const language = editor.document.languageId;
  
  try {
    vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Explaining code...",
      cancellable: false
    }, async () => {
      const context = getCodeContext(editor, selection);
      const result = await analyzeCodeWithAPI(selectedText, language, 'explain', context);
      
      // Show result in a new document
      const doc = await vscode.workspace.openTextDocument({
        content: `# Code Explanation\n\n## Original Code\n\`\`\`${language}\n${selectedText}\n\`\`\`\n\n## Explanation\n${result.analysis}`,
        language: 'markdown'
      });
      await vscode.window.showTextDocument(doc);
    });
  } catch (error: any) {
    vscode.window.showErrorMessage(`Explanation failed: ${error.message}`);
  }
}

export async function reviewCode() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showErrorMessage('No active editor found');
    return;
  }

  const selection = editor.selection;
  if (selection.isEmpty) {
    vscode.window.showErrorMessage('Please select some code to review');
    return;
  }

  const selectedText = editor.document.getText(selection);
  const language = editor.document.languageId;
  
  try {
    vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Reviewing code...",
      cancellable: false
    }, async () => {
      const context = getCodeContext(editor, selection);
      const result = await analyzeCodeWithAPI(selectedText, language, 'review', context);
      
      // Show result in a new document
      const doc = await vscode.workspace.openTextDocument({
        content: `# Code Review\n\n## Original Code\n\`\`\`${language}\n${selectedText}\n\`\`\`\n\n## Review\n${result.analysis}`,
        language: 'markdown'
      });
      await vscode.window.showTextDocument(doc);
    });
  } catch (error: any) {
    vscode.window.showErrorMessage(`Code review failed: ${error.message}`);
  }
}

export async function optimizeCode() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showErrorMessage('No active editor found');
    return;
  }

  const selection = editor.selection;
  if (selection.isEmpty) {
    vscode.window.showErrorMessage('Please select some code to optimize');
    return;
  }

  const selectedText = editor.document.getText(selection);
  const language = editor.document.languageId;
  
  try {
    vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Optimizing code...",
      cancellable: false
    }, async () => {
      const context = getCodeContext(editor, selection);
      const result = await analyzeCodeWithAPI(selectedText, language, 'optimize', context);
      
      // Show result in a new document
      const doc = await vscode.workspace.openTextDocument({
        content: `# Code Optimization\n\n## Original Code\n\`\`\`${language}\n${selectedText}\n\`\`\`\n\n## Optimization Suggestions\n${result.analysis}`,
        language: 'markdown'
      });
      await vscode.window.showTextDocument(doc);
    });
  } catch (error: any) {
    vscode.window.showErrorMessage(`Code optimization failed: ${error.message}`);
  }
}

export async function generateCode() {
  const description = await vscode.window.showInputBox({
    prompt: 'Describe the code you want to generate',
    placeHolder: 'e.g., "Create a function that sorts an array of objects by name"'
  });

  if (!description) {
    return;
  }

  const editor = vscode.window.activeTextEditor;
  const language = editor?.document.languageId || 'javascript';

  try {
    vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Generating code...",
      cancellable: false
    }, async () => {
      const result = await generateCodeWithAPI(description, language);
      
      // Show result in a new document
      const doc = await vscode.workspace.openTextDocument({
        content: `# Generated Code\n\n## Description\n${description}\n\n## Generated Code\n${result.code}`,
        language: 'markdown'
      });
      await vscode.window.showTextDocument(doc);
    });
  } catch (error: any) {
    vscode.window.showErrorMessage(`Code generation failed: ${error.message}`);
  }
}

function getCodeContext(editor: vscode.TextEditor, selection: vscode.Selection): string {
  const config = vscode.workspace.getConfiguration('oagent');
  const autoIncludeContext = config.get<boolean>('autoIncludeContext', true);
  const contextLines = config.get<number>('contextLines', 10);

  if (!autoIncludeContext) {
    return '';
  }

  const document = editor.document;
  const startLine = Math.max(0, selection.start.line - contextLines);
  const endLine = Math.min(document.lineCount - 1, selection.end.line + contextLines);

  const contextRange = new vscode.Range(startLine, 0, endLine, document.lineAt(endLine).text.length);
  const contextText = document.getText(contextRange);

  return `File: ${document.fileName}\nContext (lines ${startLine + 1}-${endLine + 1}):\n${contextText}`;
}