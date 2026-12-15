const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Fireland Crew AI 19</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
      </head>
      <body style="background:#111;color:white;text-align:center;font-family:Arial;padding:40px">
        <h1>🔥 FIRELAND CREW AI 19 🔥</h1>
        <h2>Welcome to the Crew!</h2>
        <p>Your AI assistant is online.</p>
      </body>
    </html>
  `);
});
app.post('/chat', async (req, res) => {
  try {
    const messages = req.body.messages || [];

    const response = await fetch(
      'https://api.openai.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
                    'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4.1-mini',
          messages: [
            {
              role: 'system',
              content: 'You are Fireland Crew AI 19. You are a friendly, funny male AI assistant. Call the user Boss.'
            },
            ...messages
          ]
        })
      }
    );

    const data = await response.json();

    res.json({
      reply: data.choices[0].message.content
    });

  } catch (error) {
    res.status(500).json({ error: 'AI connection failed' });
  }
});

app.listen(process.env.PORT || 3001);
