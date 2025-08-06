const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Store conversation history per session (in production, use proper session management)
const conversations = new Map();

// Chat endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message, sessionId = 'default' } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({ error: 'OpenAI API key not configured' });
        }

        // Get or create conversation history
        if (!conversations.has(sessionId)) {
            conversations.set(sessionId, []);
        }
        
        const conversation = conversations.get(sessionId);
        
        // Add user message to conversation
        conversation.push({ role: 'user', content: message });

        // Prepare messages for OpenAI API
        const messages = [
            { role: 'system', content: 'You are a helpful assistant.' },
            ...conversation
        ];

        // Make direct API call to OpenAI
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: messages,
                max_tokens: 500,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('OpenAI API Error:', errorData);
            return res.status(response.status).json({ 
                error: 'Failed to get response from OpenAI',
                details: errorData.error?.message || 'Unknown error'
            });
        }

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;

        // Add AI response to conversation
        conversation.push({ role: 'assistant', content: aiResponse });

        // Keep conversation history manageable (last 10 exchanges)
        if (conversation.length > 20) {
            conversation.splice(0, conversation.length - 20);
        }

        res.json({ 
            response: aiResponse,
            success: true
        });

    } catch (error) {
        console.error('Chat endpoint error:', error);
        res.status(500).json({ 
            error: 'Internal server error',
            details: error.message
        });
    }
});

// Clear conversation endpoint
app.post('/api/clear', (req, res) => {
    const { sessionId = 'default' } = req.body;
    conversations.delete(sessionId);
    res.json({ success: true, message: 'Conversation cleared' });
});

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🤖 Chatbot server running on http://localhost:${PORT}`);
    console.log(`📁 Serving static files from 'public' directory`);
    
    if (!process.env.OPENAI_API_KEY) {
        console.log('⚠️  Warning: OPENAI_API_KEY not set. Please create a .env file with your API key.');
    }
}); 