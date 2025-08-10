# OAgent VS Code Extension

The OAgent VS Code extension provides AI-powered code assistance directly in your editor.

## Features

- **Interactive Chat**: Chat with AI about your code
- **Code Analysis**: Right-click to analyze, explain, or review code
- **Context Awareness**: Automatically includes relevant code context
- **Multiple Models**: Support for various OpenAI models
- **Quick Actions**: Fast access via context menu and command palette

## Installation

1. Install dependencies: `npm install`
2. Compile: `npm run compile`
3. Press F5 in VS Code to launch in development mode

## Commands

- `OAgent: Open Chat` - Open the chat panel
- `OAgent: Analyze Selected Code` - Analyze selected code
- `OAgent: Explain Selected Code` - Get code explanation
- `OAgent: Review Selected Code` - Get code review
- `OAgent: Optimize Selected Code` - Get optimization suggestions
- `OAgent: Generate Code` - Generate code from description

## Settings

- `oagent.apiUrl` - Backend API URL
- `oagent.defaultModel` - Default AI model
- `oagent.autoIncludeContext` - Auto-include code context
- `oagent.contextLines` - Number of context lines

## Usage

1. Start the backend server
2. Open VS Code with the extension
3. Use Command Palette or right-click on code
4. Chat with OAgent about your code!