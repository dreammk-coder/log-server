const express = require("express");
const app = express();

app.use(express.json());

let logs = [];

// Home route
app.get("/", (req, res) => {
  res.send("Log Server is Running ✅");
});

// RECEIVE logs from Flutter
app.post("/log", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "No text provided" });
  }

  const entry = {
    text,
    time: new Date().toISOString(),
  };

  logs.push(entry);
  console.log("📩 LOG RECEIVED:", entry);

  res.json({ success: true });
});

// VIEW logs in browser
app.get("/logs", (req, res) => {
  res.json(logs);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
