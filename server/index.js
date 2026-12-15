const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <meta name="viewport"
          content="width=device-width, initial-scale=1">
        <title>Fireland Crew AI 19</title>
      </head>
      <body style="background:#101010;color:white;
        font-family:Arial;text-align:center;padding:30px">
        <h1>🔥 FIRELAND CREW AI 19 🔥</h1>
        <h2>Welcome to the Crew!</h2>
        <p>Your AI assistant is online.</p>
      </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.post("/chat", async (req, res) => {
  try {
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
          "Authorization":
            `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content:
                "You are Fireland Crew AI 19, a friendly, funny male AI assistant. Call the user Boss."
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
  console.log(`Fireland Crew AI 19 running on ${PORT}`);
});

