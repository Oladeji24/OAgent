# OAgent Backend

Express.js backend server for the OAgent AI code assistant.

## Features

- RESTful API for AI completions and chat
- Code analysis endpoints
- OpenAI integration with fallback to mock mode
- CORS support for VS Code webviews
- Health monitoring

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment:
   ```bash
   cp .env.example .env
   # Edit .env with your OpenAI API key
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Health
- `GET /health` - Server health check

### Models
- `GET /api/models` - List available models
- `GET /api/models/:id` - Get model details

### Completions
- `POST /api/completions` - Text completion
- `POST /api/chat` - Chat completion

### Code Analysis
- `POST /api/analyze` - Analyze code
- `POST /api/generate` - Generate code

## Environment Variables

```env
OPENAI_API_KEY=your_key_here
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,vscode-webview://
```

## Development

- `npm run dev` - Development with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server