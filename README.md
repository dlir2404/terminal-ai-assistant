# Terminal AI Assistant

A lightweight, terminal-based AI assistant powered by Google Gemini. Ask questions, get answers, and have conversations directly from your command line.

## Features

- 🚀 Lightweight and fast terminal interface
- 🤖 Powered by Google Gemini 2.5 Flash model
- 💬 Conversational memory within sessions
- 🔧 Easy to set up and use
- 🌐 Support for multiple AI providers (extensible)

## Prerequisites

- Node.js (version 14 or higher)
- A Google AI API key

## Getting Your Google AI API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click on "Get API key" in the left sidebar
4. Click "Create API key in new project" or select an existing project
5. Copy your API key - you'll need this for setup

**Important:** Keep your API key secure and never commit it to version control.

## Setup Guide

### 1. Clone or Download

```bash
git clone <repository-url>
cd terminal-ai-assistant
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Create .env file
touch .env  # On Unix/macOS
# OR
echo. > .env  # On Windows
```

Add your Google AI API key to the `.env` file:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with the API key you obtained from Google AI Studio.

### 4. Run the Assistant

```bash
npm start
```

### 5. Optional: Install Globally

To use the assistant from anywhere on your system:

```bash
npm run install-global
```

Then you can run it from anywhere using:

```bash
ai-ask
```

## Usage

1. Start the assistant with `npm start`
2. Type your questions or messages
3. Press Enter to send
4. The AI will respond in real-time
5. Continue the conversation - the assistant remembers context within the session
6. Press `Ctrl+C` to exit

### Example Session

```
You: What is the weather like today?
AI: I don't have access to real-time weather data, but I can help you understand how to check the weather or discuss weather-related topics. Would you like me to explain how to check the weather in your area?

You: Tell me a joke about programming
AI: Why do programmers prefer dark mode? Because light attracts bugs! 🐛

You: That's funny! Tell me another one.
AI: Here's another one: Why do Java developers wear glasses? Because they don't C#! 👓
```

## Configuration

The assistant is currently configured to use Google's Gemini 2.5 Flash model. You can modify the model or add additional providers by editing `src/index.js`.

### Supported Environment Variables

- `GOOGLE_GENERATIVE_AI_API_KEY` - Your Google AI API key (required)

## Troubleshooting

### API Key Issues

- **Error: API key not found**
  - Make sure your `.env` file exists in the root directory
  - Verify your API key is correctly set in the `.env` file
  - Ensure there are no extra spaces or quotes around the API key

### Installation Issues

- **Module not found errors**
  - Run `npm install` to ensure all dependencies are installed
  - Make sure you're using Node.js version 14 or higher

### Permission Issues (Global Install)

- On Unix/macOS, you might need to use `sudo npm run install-global`
- On Windows, run Command Prompt or PowerShell as Administrator

## Development

To modify or extend the assistant:

1. Edit `src/index.js` for core functionality
2. The conversation history is stored in the `messages` array
3. You can uncomment the tools section to add weather and temperature conversion capabilities

## License

MIT License - see LICENSE file for details

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Roadmap

- [ ] Support for additional AI providers (OpenAI, Anthropic)
- [ ] Plugin system for custom tools
- [ ] Conversation history persistence
- [ ] Configuration file support
- [ ] Colored output and better formatting
