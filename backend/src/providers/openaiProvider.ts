import axios from "axios";

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export default function openaiProvider(model: string) {
  return {
    async complete(prompt: string) {
      if (!process.env.OPENAI_API_KEY) {
        // Enhanced mock responses based on prompt content
        if (prompt.toLowerCase().includes('explain')) {
          return `[MOCK ${model}]: This code appears to be a function that processes data. Here's what it does:

1. It takes input parameters
2. Processes them according to the logic
3. Returns the result

This is a mock response since no OpenAI API key is configured. To get real AI responses, please add your OpenAI API key to the .env file.`;
        }
        
        if (prompt.toLowerCase().includes('review') || prompt.toLowerCase().includes('analyze')) {
          return `[MOCK ${model}]: Code Review Results:

✅ **Strengths:**
- Code structure looks reasonable
- Basic functionality appears correct

⚠️ **Suggestions:**
- Consider adding error handling
- Add input validation
- Include documentation/comments

🔧 **Potential Issues:**
- Check for edge cases
- Verify memory usage
- Consider performance implications

This is a mock response. Configure your OpenAI API key for detailed analysis.`;
        }

        if (prompt.toLowerCase().includes('optimize')) {
          return `[MOCK ${model}]: Optimization Suggestions:

🚀 **Performance:**
- Consider caching frequently used values
- Use more efficient algorithms where possible
- Minimize memory allocations

📝 **Code Quality:**
- Extract reusable functions
- Reduce code duplication
- Improve variable naming

This is a mock response. Add your OpenAI API key for real optimization suggestions.`;
        }

        return `[MOCK ${model}]: I received your request. This is a mock response since no OpenAI API key is configured. 

To get real AI assistance:
1. Add your OpenAI API key to the .env file
2. Restart the backend server
3. Try your request again

Your prompt was: "${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}"`;
      }

      try {
        // Parse messages if the prompt contains conversation history
        let messages: ChatMessage[];
        
        if (prompt.includes('user:') || prompt.includes('assistant:')) {
          // Convert conversation format to messages array
          messages = this.parseConversation(prompt);
        } else {
          // Single prompt
          messages = [{ role: "user", content: prompt }];
        }

        const resp = await axios.post(
          "https://api.openai.com/v1/chat/completions",
          {
            model,
            messages,
            temperature: 0.7,
            max_tokens: 2000,
            top_p: 1,
            frequency_penalty: 0,
            presence_penalty: 0
          },
          {
            headers: {
              "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
              "Content-Type": "application/json"
            },
            timeout: 30000 // 30 second timeout
          }
        );

        return resp.data.choices[0].message.content;
      } catch (error: any) {
        console.error('OpenAI API Error:', error.response?.data || error.message);
        
        if (error.response?.status === 401) {
          throw new Error('Invalid OpenAI API key. Please check your configuration.');
        } else if (error.response?.status === 429) {
          throw new Error('OpenAI API rate limit exceeded. Please try again later.');
        } else if (error.response?.status === 500) {
          throw new Error('OpenAI API server error. Please try again later.');
        } else if (error.code === 'ECONNABORTED') {
          throw new Error('Request timeout. The AI service took too long to respond.');
        } else {
          throw new Error(`OpenAI API error: ${error.message}`);
        }
      }
    },

    parseConversation(prompt: string): ChatMessage[] {
      const messages: ChatMessage[] = [];
      const lines = prompt.split('\n\n');
      
      for (const line of lines) {
        if (line.startsWith('system:')) {
          messages.push({ role: 'system', content: line.substring(7).trim() });
        } else if (line.startsWith('user:')) {
          messages.push({ role: 'user', content: line.substring(5).trim() });
        } else if (line.startsWith('assistant:')) {
          messages.push({ role: 'assistant', content: line.substring(10).trim() });
        }
      }
      
      // If no messages were parsed, treat the entire prompt as a user message
      if (messages.length === 0) {
        messages.push({ role: 'user', content: prompt });
      }
      
      return messages;
    }
  };
}