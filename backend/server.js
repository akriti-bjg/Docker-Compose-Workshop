const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

// Chat endpoint
app.post("/api/chat", (req, res) => {
  const message = req.body.message;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      reply: "Please enter a message."
    });
  }

  const input = message.toLowerCase();
  let reply;

  if (input.includes("hello") || input.includes("hi")) {
    reply = "Hello! Welcome to our chatbot. How can I help you?";
  } else if (input.includes("name")) {
    reply = "I am your Docker Workshop chatbot!";
  } else if (input.includes("docker")) {
    reply = "Docker helps you package applications into portable containers.";
  } else if (input.includes("help")) {
    reply = "I can answer questions about Docker, greetings, and general topics.";
  } else if (input.includes("bye")) {
    reply = "Goodbye! Have a great day!";
  } else {
    reply = "Interesting! Tell me a little more about that.";
  }

  res.json({ reply });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});