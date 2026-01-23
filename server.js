const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

const LOG_FILE = "logs.json";

// Create logs file if not exists
if (!fs.existsSync(LOG_FILE)) {
  fs.writeFileSync(LOG_FILE, JSON.stringify([]));
}

// Receive logs from Flutter
app.post("/log", (req, res) => {
  const text = req.body.text;

  if (!text) {
    return res.status(400).json({ error: "No text received" });
  }

  console.log("RECEIVED FROM APP:", text);

  const logs = JSON.parse(fs.readFileSync(LOG_FILE));
  logs.push({ text, time: new Date().toISOString() });

  fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));

  res.json({ success: true });
});

// Show logs in browser
app.get("/logs", (req, res) => {
  const logs = JSON.parse(fs.readFileSync(LOG_FILE));
  res.json(logs);
});

// Root test page
app.get("/", (req, res) => {
  res.send("Log Server is Running ✅");
});

// Render dynamic port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
