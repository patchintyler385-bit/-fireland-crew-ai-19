const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
  res.send(`

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Fireland Crew AI 19</title>
<style>
body {
  background: #101010;
  color: white;
  font-family: Arial;
  margin: 0;
  padding: 20px;
}
h1 { text-align: center; color: #ff6b35; }
#chat {
  height: 65vh;
  overflow-y: auto;
  padding: 10px;
  background: #1c1c1c;
  border-radius: 12px;
}
.msg {
  padding: 12px;
  margin: 10px 0;
  border-radius: 10px;
  background: #303030;
  overflow-wrap: anywhere;
}
.user { background: #58318b; }
form { display: flex; gap: 8px; margin-top: 15px; }
input {
  flex: 1;
  padding: 14px;
  border-radius: 10px;
  border: 0;
  min-width: 0;
}
button {
  background: #ff6b35;
  color: white;
  border: 0;
  padding: 14px;
  border-radius: 10px;
  font-weight: bold;
}
</style>
</head>
<body>
<h1>🔥 FIRELAND CREW AI 19 🔥</h1>
<div id="chat">
<div class="msg">Welcome to the Crew! 🔥 I'm ready to chat.</div>
</div>
<form id="form">
<input id="input" placeholder="Message your AI..." autocomplete="off">
<button id="send">SEND</button>
</form>
<script>
const messages = [];
const chat = document.getElementById('chat');
const input = document.getElementById('input');
const form = document.getElementById('form');

function show(text, role) {
  const div = document.createElement('div');
  div.className = 'msg ' + role;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

form.addEventListener('submit', async function(e) {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  show(text, 'user');
  messages.push({role:'user', content:text});

  const button = document.getElementById('send');
  button.disabled = true;
  button.textContent = '...';

  try {
    const response = await fetch('/chat', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({messages})
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'AI request failed');

    messages.push({role:'assistant', content:data.reply});
    show(data.reply, 'assistant');
  } catch (error) {
    show('Error: ' + error.message, 'assistant');
  } finally {
    button.disabled = false;
    button.textContent = 'SEND';
  }
});
</script>
</body>
</html>
  `);
});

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
