# OAgent - AI Code Assistant

OAgent is a powerful AI-powered code assistant that integrates with Visual Studio Code to help developers with code analysis, generation, and optimization.

## Features

### 🤖 AI Chat Interface
- Interactive chat panel with context-aware conversations
- Automatic code context inclusion
- Multiple AI model support
- Persistent chat history

### 🔍 Code Analysis
- **Code Review**: Get detailed feedback on code quality, best practices, and potential issues
- **Code Explanation**: Understand complex code with detailed explanations
- **Code Optimization**: Receive suggestions for performance and efficiency improvements
- **Bug Detection**: Identify potential bugs and edge cases

### ⚡ Quick Actions
- Right-click context menu integration
- Analyze selected code instantly
- Generate code from descriptions
- Review and optimize code snippets

### 🛠️ Customizable Settings
- Configurable API endpoints
- Model selection
- Context inclusion preferences
- Adjustable context window size

## Installation

### Prerequisites
- Visual Studio Code 1.80.0 or higher
- Node.js 16.0 or higher
- OpenAI API key (optional - works in mock mode without it)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Configure your OpenAI API key in `.env`:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

The backend will start on `http://localhost:3000`

### VS Code Extension Setup

1. Navigate to the extension directory:
   ```bash
   cd vscode-extension
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Compile the extension:
   ```bash
   npm run compile
   ```

4. Open VS Code and press `F5` to launch the extension in development mode

## Usage

### Opening the Chat Panel
- Use Command Palette: `Ctrl+Shift+P` → "OAgent: Open Chat"
- Or use the welcome notification when first activated

### Code Analysis
1. Select code in your editor
2. Right-click and choose from OAgent options:
   - **Analyze Selected Code** - General analysis
   - **Explain Selected Code** - Detailed explanation
   - **Review Selected Code** - Code review
   - **Optimize Selected Code** - Optimization suggestions

### Chat Interface
- Type questions about your code
- Toggle "Include current code context" to automatically include surrounding code
- Use `Ctrl+Enter` to send messages quickly
- Clear chat history with the "Clear Chat" button

## Configuration

### Extension Settings

Access settings via `File > Preferences > Settings` and search for "OAgent":

- **API URL**: Backend server URL (default: `http://localhost:3000/api`)
- **Default Model**: AI model to use (default: `gpt-3.5-turbo`)
- **Auto Include Context**: Automatically include code context (default: `true`)
- **Context Lines**: Number of context lines around selection (default: `10`)

### Backend Configuration

Environment variables in `.env`:

```env
# OpenAI API Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,vscode-webview://
```

## API Endpoints

### Models
- `GET /api/models` - List available models
- `GET /api/models/:modelId` - Get model details

### Completions
- `POST /api/completions` - Generate text completions
- `POST /api/chat` - Chat with conversation history

### Code Analysis
- `POST /api/analyze` - Analyze code with specific analysis type
- `POST /api/generate` - Generate code from description

## Development

### Backend Development
```bash
cd backend
npm run dev    # Start with hot reload
npm run build  # Build for production
npm start      # Start production server
```

### Extension Development
```bash
cd vscode-extension
npm run watch  # Watch for changes
npm run compile # Compile TypeScript
```

### Testing
- Backend includes health check endpoint: `GET /health`
- Extension works in mock mode without API key for testing

## Architecture

```
OAgent/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── server.ts       # Main server file
│   │   ├── routes/         # API route handlers
│   │   └── providers/      # AI provider integrations
│   └── package.json
├── vscode-extension/        # VS Code extension
│   ├── src/
│   │   ├── extension.ts    # Extension entry point
│   │   ├── chatPanel.ts    # Chat interface
│   │   ├── codeActions.ts  # Code analysis actions
│   │   └── apiClient.ts    # API communication
│   └── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Check the VS Code Developer Console for error messages
- Verify backend server is running on correct port
- Ensure OpenAI API key is valid (if using real API)
- Check network connectivity between extension and backend

## Roadmap

- [ ] Support for additional AI providers (Anthropic, Cohere, etc.)
- [ ] Code completion and inline suggestions
- [ ] Project-wide code analysis
- [ ] Custom prompt templates
- [ ] Integration with version control systems
- [ ] Code refactoring suggestions
- [ ] Unit test generation
- [ ] Documentation generation