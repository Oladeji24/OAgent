import * as vscode from "vscode";
import { ChatPanel } from "./chatPanel";
import { analyzeCode, explainCode, generateCode, reviewCode, optimizeCode } from "./codeActions";

export function activate(context: vscode.ExtensionContext) {
  console.log('🚀 OAgent extension is now active!');

  // Register chat command
  const openChatCommand = vscode.commands.registerCommand("oagent.openChat", () => {
    ChatPanel.createOrShow(context.extensionUri);
  });

  // Register code analysis commands
  const analyzeCodeCommand = vscode.commands.registerCommand("oagent.analyzeCode", async () => {
    await analyzeCode();
  });

  const explainCodeCommand = vscode.commands.registerCommand("oagent.explainCode", async () => {
    await explainCode();
  });

  const generateCodeCommand = vscode.commands.registerCommand("oagent.generateCode", async () => {
    await generateCode();
  });

  const reviewCodeCommand = vscode.commands.registerCommand("oagent.reviewCode", async () => {
    await reviewCode();
  });

  const optimizeCodeCommand = vscode.commands.registerCommand("oagent.optimizeCode", async () => {
    await optimizeCode();
  });

  // Add all commands to subscriptions
  context.subscriptions.push(
    openChatCommand,
    analyzeCodeCommand,
    explainCodeCommand,
    generateCodeCommand,
    reviewCodeCommand,
    optimizeCodeCommand
  );

  // Show welcome message on first activation
  const hasShownWelcome = context.globalState.get('oagent.hasShownWelcome', false);
  if (!hasShownWelcome) {
    vscode.window.showInformationMessage(
      'Welcome to OAgent! Your AI coding assistant is ready. Right-click on code to get started.',
      'Open Chat', 'Settings'
    ).then(selection => {
      if (selection === 'Open Chat') {
        vscode.commands.executeCommand('oagent.openChat');
      } else if (selection === 'Settings') {
        vscode.commands.executeCommand('workbench.action.openSettings', 'oagent');
      }
    });
    context.globalState.update('oagent.hasShownWelcome', true);
  }
}

export function deactivate() {
  console.log('👋 OAgent extension is now deactivated');
}