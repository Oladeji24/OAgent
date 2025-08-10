import * as vscode from "vscode";
import { getCompletion, getModels, chatWithAPI } from "./apiClient";

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export class ChatPanel {
  public static currentPanel: ChatPanel | undefined;
  private readonly panel: vscode.WebviewPanel;
  private disposables: vscode.Disposable[] = [];
  private chatHistory: ChatMessage[] = [];

  public static createOrShow(extensionUri: vscode.Uri) {
    const column = vscode.ViewColumn.Beside;

    if (ChatPanel.currentPanel) {
      ChatPanel.currentPanel.panel.reveal(column);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      "oagentChat",
      "OAgent Chat",
      column,
      { 
        enableScripts: true,
        retainContextWhenHidden: true
      }
    );

    ChatPanel.currentPanel = new ChatPanel(panel, extensionUri);
  }

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    this.panel = panel;

    this.panel.webview.html = this.getHtml();

    this.panel.webview.onDidReceiveMessage(async (message) => {
      switch (message.command) {
        case "sendMessage":
          await this.handleSendMessage(message.text, message.includeContext);
          break;
        case "clearChat":
          this.clearChat();
          break;
        case "loadModels":
          await this.loadModels();
          break;
      }
    });

    this.panel.onDidDispose(() => this.dispose(), null, this.disposables);
    
    // Load models when panel is created
    this.loadModels();
  }

  private async handleSendMessage(text: string, includeContext: boolean) {
    if (!text.trim()) return;

    // Add user message to history
    const userMessage: ChatMessage = {
      role: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };
    this.chatHistory.push(userMessage);

    // Update UI with user message
    this.panel.webview.postMessage({
      command: "addMessage",
      message: userMessage
    });

    // Show typing indicator
    this.panel.webview.postMessage({
      command: "showTyping",
      show: true
    });

    try {
      // Get context if requested
      let context = '';
      if (includeContext) {
        context = this.getCurrentCodeContext();
      }

      // Get AI response
      const response = await chatWithAPI(this.chatHistory, context);

      // Add assistant message to history
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString()
      };
      this.chatHistory.push(assistantMessage);

      // Update UI with assistant message
      this.panel.webview.postMessage({
        command: "addMessage",
        message: assistantMessage
      });

    } catch (error: any) {
      // Add error message
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}`,
        timestamp: new Date().toISOString()
      };

      this.panel.webview.postMessage({
        command: "addMessage",
        message: errorMessage
      });
    } finally {
      // Hide typing indicator
      this.panel.webview.postMessage({
        command: "showTyping",
        show: false
      });
    }
  }

  private async loadModels() {
    try {
      const models = await getModels();
      this.panel.webview.postMessage({
        command: "updateModels",
        models: models
      });
    } catch (error) {
      console.error('Failed to load models:', error);
    }
  }

  private clearChat() {
    this.chatHistory = [];
    this.panel.webview.postMessage({
      command: "clearMessages"
    });
  }

  private getCurrentCodeContext(): string {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return '';

    const document = editor.document;
    const selection = editor.selection;

    if (!selection.isEmpty) {
      // If there's a selection, include it with some context
      const selectedText = document.getText(selection);
      const startLine = Math.max(0, selection.start.line - 5);
      const endLine = Math.min(document.lineCount - 1, selection.end.line + 5);
      const contextRange = new vscode.Range(startLine, 0, endLine, document.lineAt(endLine).text.length);
      const contextText = document.getText(contextRange);

      return `File: ${document.fileName}
Language: ${document.languageId}
Selected Code:
\`\`\`${document.languageId}
${selectedText}
\`\`\`

Context (lines ${startLine + 1}-${endLine + 1}):
\`\`\`${document.languageId}
${contextText}
\`\`\``;
    } else {
      // If no selection, include current function or a reasonable amount of context
      const currentLine = selection.active.line;
      const startLine = Math.max(0, currentLine - 10);
      const endLine = Math.min(document.lineCount - 1, currentLine + 10);
      const contextRange = new vscode.Range(startLine, 0, endLine, document.lineAt(endLine).text.length);
      const contextText = document.getText(contextRange);

      return `File: ${document.fileName}
Language: ${document.languageId}
Current Context (lines ${startLine + 1}-${endLine + 1}):
\`\`\`${document.languageId}
${contextText}
\`\`\``;
    }
  }

  private getHtml() {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OAgent Chat</title>
        <style>
          body {
            font-family: var(--vscode-font-family);
            font-size: var(--vscode-font-size);
            color: var(--vscode-foreground);
            background-color: var(--vscode-editor-background);
            margin: 0;
            padding: 20px;
            height: 100vh;
            display: flex;
            flex-direction: column;
          }
          
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 1px solid var(--vscode-panel-border);
          }
          
          .title {
            font-size: 18px;
            font-weight: bold;
            color: var(--vscode-titleBar-activeForeground);
          }
          
          .controls {
            display: flex;
            gap: 10px;
            align-items: center;
          }
          
          .chat-container {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }
          
          .messages {
            flex: 1;
            overflow-y: auto;
            padding: 10px;
            border: 1px solid var(--vscode-panel-border);
            border-radius: 4px;
            margin-bottom: 20px;
            background-color: var(--vscode-editor-background);
          }
          
          .message {
            margin-bottom: 15px;
            padding: 10px;
            border-radius: 8px;
            max-width: 80%;
          }
          
          .message.user {
            background-color: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            margin-left: auto;
            text-align: right;
          }
          
          .message.assistant {
            background-color: var(--vscode-input-background);
            border: 1px solid var(--vscode-input-border);
          }
          
          .message-content {
            white-space: pre-wrap;
            word-wrap: break-word;
          }
          
          .message-time {
            font-size: 11px;
            opacity: 0.7;
            margin-top: 5px;
          }
          
          .input-container {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          
          .input-row {
            display: flex;
            gap: 10px;
            align-items: flex-end;
          }
          
          .input-area {
            flex: 1;
            min-height: 60px;
            padding: 10px;
            border: 1px solid var(--vscode-input-border);
            border-radius: 4px;
            background-color: var(--vscode-input-background);
            color: var(--vscode-input-foreground);
            font-family: inherit;
            font-size: inherit;
            resize: vertical;
          }
          
          .send-button {
            padding: 10px 20px;
            background-color: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: inherit;
          }
          
          .send-button:hover {
            background-color: var(--vscode-button-hoverBackground);
          }
          
          .send-button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          .options {
            display: flex;
            gap: 15px;
            align-items: center;
            font-size: 12px;
          }
          
          .checkbox-container {
            display: flex;
            align-items: center;
            gap: 5px;
          }
          
          .clear-button {
            padding: 5px 10px;
            background-color: var(--vscode-button-secondaryBackground);
            color: var(--vscode-button-secondaryForeground);
            border: 1px solid var(--vscode-button-border);
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
          }
          
          .clear-button:hover {
            background-color: var(--vscode-button-secondaryHoverBackground);
          }
          
          .typing-indicator {
            display: none;
            padding: 10px;
            font-style: italic;
            opacity: 0.7;
          }
          
          .typing-indicator.show {
            display: block;
          }
          
          .model-selector {
            padding: 4px 8px;
            background-color: var(--vscode-dropdown-background);
            color: var(--vscode-dropdown-foreground);
            border: 1px solid var(--vscode-dropdown-border);
            border-radius: 4px;
            font-size: 12px;
          }
          
          pre {
            background-color: var(--vscode-textCodeBlock-background);
            padding: 10px;
            border-radius: 4px;
            overflow-x: auto;
            margin: 10px 0;
          }
          
          code {
            background-color: var(--vscode-textCodeBlock-background);
            padding: 2px 4px;
            border-radius: 2px;
            font-family: var(--vscode-editor-font-family);
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="title">🤖 OAgent Chat</div>
          <div class="controls">
            <select id="modelSelector" class="model-selector">
              <option value="">Loading models...</option>
            </select>
            <button id="clearButton" class="clear-button">Clear Chat</button>
          </div>
        </div>
        
        <div class="chat-container">
          <div id="messages" class="messages">
            <div class="message assistant">
              <div class="message-content">Hello! I'm OAgent, your AI coding assistant. I can help you with:
              
• Code analysis and review
• Explaining complex code
• Generating new code
• Debugging assistance
• Optimization suggestions

You can also right-click on code in your editor for quick actions. How can I help you today?</div>
            </div>
          </div>
          
          <div class="typing-indicator" id="typingIndicator">
            OAgent is thinking...
          </div>
          
          <div class="input-container">
            <div class="options">
              <div class="checkbox-container">
                <input type="checkbox" id="includeContext" checked>
                <label for="includeContext">Include current code context</label>
              </div>
            </div>
            
            <div class="input-row">
              <textarea 
                id="messageInput" 
                class="input-area" 
                placeholder="Ask me anything about your code..."
                rows="3"
              ></textarea>
              <button id="sendButton" class="send-button">Send</button>
            </div>
          </div>
        </div>

        <script>
          const vscode = acquireVsCodeApi();
          const messagesContainer = document.getElementById('messages');
          const messageInput = document.getElementById('messageInput');
          const sendButton = document.getElementById('sendButton');
          const clearButton = document.getElementById('clearButton');
          const includeContextCheckbox = document.getElementById('includeContext');
          const typingIndicator = document.getElementById('typingIndicator');
          const modelSelector = document.getElementById('modelSelector');

          // Send message function
          function sendMessage() {
            const text = messageInput.value.trim();
            if (!text) return;

            const includeContext = includeContextCheckbox.checked;
            
            vscode.postMessage({
              command: 'sendMessage',
              text: text,
              includeContext: includeContext
            });

            messageInput.value = '';
            sendButton.disabled = true;
          }

          // Event listeners
          sendButton.addEventListener('click', sendMessage);
          
          messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              sendMessage();
            }
          });

          messageInput.addEventListener('input', () => {
            sendButton.disabled = !messageInput.value.trim();
          });

          clearButton.addEventListener('click', () => {
            vscode.postMessage({ command: 'clearChat' });
          });

          // Handle messages from extension
          window.addEventListener('message', event => {
            const message = event.data;
            
            switch (message.command) {
              case 'addMessage':
                addMessageToChat(message.message);
                break;
              case 'clearMessages':
                clearMessages();
                break;
              case 'showTyping':
                showTypingIndicator(message.show);
                break;
              case 'updateModels':
                updateModelSelector(message.models);
                break;
            }
          });

          function addMessageToChat(message) {
            const messageDiv = document.createElement('div');
            messageDiv.className = \`message \${message.role}\`;
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            contentDiv.textContent = message.content;
            
            const timeDiv = document.createElement('div');
            timeDiv.className = 'message-time';
            timeDiv.textContent = new Date(message.timestamp).toLocaleTimeString();
            
            messageDiv.appendChild(contentDiv);
            messageDiv.appendChild(timeDiv);
            messagesContainer.appendChild(messageDiv);
            
            // Scroll to bottom
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            // Re-enable send button
            sendButton.disabled = false;
          }

          function clearMessages() {
            messagesContainer.innerHTML = '';
          }

          function showTypingIndicator(show) {
            if (show) {
              typingIndicator.classList.add('show');
            } else {
              typingIndicator.classList.remove('show');
            }
          }

          function updateModelSelector(models) {
            modelSelector.innerHTML = '';
            models.forEach(model => {
              const option = document.createElement('option');
              option.value = model;
              option.textContent = model;
              modelSelector.appendChild(option);
            });
          }

          // Load models on startup
          vscode.postMessage({ command: 'loadModels' });
          
          // Focus input on load
          messageInput.focus();
        </script>
      </body>
      </html>
    `;
  }

  public dispose() {
    ChatPanel.currentPanel = undefined;
    this.panel.dispose();
    while (this.disposables.length) {
      const x = this.disposables.pop();
      if (x) x.dispose();
    }
  }
}