# 🤖 OpenAI Chatbot

A simple, efficient web-based chatbot powered by OpenAI's GPT API with a clean HTML/CSS/JavaScript frontend and Node.js/Express backend.

## ✨ Features

- **Clean Interface**: Modern, responsive design that works on desktop and mobile
- **Real-time Chat**: Instant messaging with OpenAI's GPT-3.5-turbo
- **Conversation Memory**: Maintains context throughout the conversation
- **Loading Indicators**: Visual feedback during API calls
- **Error Handling**: Graceful error messages and offline detection
- **Auto-resize Input**: Smart textarea that adapts to content length
- **Clear Chat**: Reset conversation history with one click

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **API**: Direct REST calls to OpenAI API
- **No frameworks**: Simple, lightweight implementation

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- OpenAI API key

### Installation

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the template file
   cp env.template .env
   
   # Edit .env and add your OpenAI API key
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   ```

4. **Get your OpenAI API key**
   - Go to [OpenAI API Keys](https://platform.openai.com/api-keys)
   - Create a new API key
   - Copy it to your `.env` file

5. **Start the server**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Or production mode
   npm start
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - Start chatting with your AI assistant!

## 📁 Project Structure

```
openai-chatbot/
├── public/              # Frontend files
│   ├── index.html      # Main HTML file
│   ├── style.css       # Styles and responsive design
│   └── script.js       # JavaScript functionality
├── server.js           # Express server and OpenAI integration
├── package.json        # Dependencies and scripts
├── env.template        # Environment variables template
└── README.md          # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key | Required |
| `PORT` | Server port | 3000 |

### OpenAI Settings

You can modify the OpenAI API parameters in `server.js`:

```javascript
body: JSON.stringify({
    model: 'gpt-3.5-turbo',     // AI model
    messages: messages,          // Conversation history
    max_tokens: 500,            // Response length limit
    temperature: 0.7            // Response creativity (0-1)
})
```

## 💡 Usage Tips

- **Enter Key**: Send message (Shift+Enter for new line)
- **Clear Chat**: Use the button to reset conversation
- **Mobile Friendly**: Works great on phones and tablets
- **Conversation Context**: The AI remembers your conversation
- **Error Recovery**: Automatic error handling with retry suggestions

## 🔒 Security Notes

- API key is stored securely on the server (never exposed to frontend)
- CORS is properly configured
- Input validation prevents empty messages
- Rate limiting recommended for production use

## 🚀 Deployment

### Local Development
The app runs on `http://localhost:3000` by default.

### Production Deployment

**Option 1: Traditional VPS**
1. Upload files to your server
2. Install Node.js and npm
3. Set environment variables
4. Run `npm install && npm start`
5. Use a process manager like PM2
6. Set up nginx for SSL and reverse proxy

**Option 2: Cloud Platforms**
- **Railway**: Connect GitHub repo, set env vars
- **Render**: Deploy from GitHub with build command `npm install`
- **Heroku**: Use Heroku CLI or GitHub integration

## 🛠️ Customization

### Styling
Edit `public/style.css` to change colors, fonts, or layout:
- Color scheme: Modify CSS custom properties
- Layout: Adjust flexbox properties
- Animations: Update CSS keyframes

### AI Behavior
Edit `server.js` to change AI personality:
```javascript
const messages = [
    { role: 'system', content: 'Your custom system message here.' },
    ...conversation
];
```

### Features
- Add user authentication
- Implement message persistence
- Add file upload capability
- Include voice messages

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Serve the main HTML page |
| `/api/chat` | POST | Send message to AI |
| `/api/clear` | POST | Clear conversation history |

## ⚠️ Troubleshooting

**Common Issues:**

1. **"OpenAI API key not configured"**
   - Make sure you created a `.env` file
   - Check that your API key is correct
   - Restart the server after adding the key

2. **"Failed to get response from OpenAI"**
   - Check your API key validity
   - Verify you have OpenAI API credits
   - Check your internet connection

3. **Server won't start**
   - Make sure port 3000 isn't already in use
   - Check if all dependencies are installed
   - Verify Node.js version (v14+)

4. **Styles not loading**
   - Clear browser cache
   - Check browser console for errors
   - Verify file paths are correct

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy chatting! 🎉** 