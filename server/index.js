const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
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
  text-align: center;
  padding: 20px;
}
h1 { color: #ff3030; }
#chat {
  max-width: 600px;
  margin: 20px auto;
  background: #222;
  padding: 15px;
  border-radius: 12px;
}
#messages {
  height: 350px;
  overflow-y: auto;
  text-align: left;
  padding: 10px;
}
input {
  width: 65%;
  padding: 12px;
  border-radius: 8px;
  border: none;
}
button {
  padding: 12px;
  background: #d00000;
  color: white;
  border: none;
  border-radius: 8px;
}
</style>
</head>
<body>
<h1>🔥 FIRELAND CREW AI 19 🔥</h1>
<h2>Welcome to the Crew, Boss!</h2>
<div id="chat">
  <div id="messages">
    <p><b>Fireland AI:</b> What's up, Boss? I'm ready!</p>
  </div>
  <form id="chatForm">
    <input id="message" placeholder="Talk to your AI..." required>
    <button type="submit">Send</button>
  </form>
</div>
<script>
const form = document.getElementById("chatForm");
const input = document.getElementById("message");
const messagesBox = document.getElementById("messages");
const messages = [];

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  messages.push({ role: "user", content: message });

  const userLine = document.createElement("p");
  userLine.textContent = "You: " + message;
  messagesBox.appendChild(userLine);

  input.value = "";
  const waiting = document.createElement("p");
  waiting.textContent = "Fireland AI is typing...";
  messagesBox.appendChild(waiting);

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });

    const data = await response.json();
    waiting.remove();

    if (!response.ok) {
      throw new Error(data.error || "Chat request failed");
    }

    const reply = data.reply || "No reply received.";
    messages.push({ role: "assistant", content: reply });

    const replyLine = document.createElement("p");
    replyLine.textContent = "Fireland AI: " + reply;
    messagesBox.appendChild(replyLine);

  } catch (error) {
    waiting.textContent = "Error: " + error.message;
  }

  messagesBox.scrollTop = messagesBox.scrollHeight;
});
</script>
</body>
</html>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.post("/chat", async (req, res) => {
  console.log("FIRELAND CHAT MESSAGE RECEIVED");
  try{
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OpenAI API key is missing"
      });
    }

    const messages = req.body.messages || [];

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content: "You are Fireland Crew AI 19, a friendly, funny male AI assistant. Call the user Boss."
            },
            ...messages
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "OpenAI request failed"
      });
    }

    res.json({
      reply: data.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "AI connection failed"
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Fireland Crew AI 19 running on " + PORT);
});

