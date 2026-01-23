const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

// Home
app.get("/", (req, res) => {
  res.send("Log Server is Running ✅");
});

// Receive logs
app.post("/log", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "No text received" });
  }

  const logLine = `[${new Date().toISOString()}] ${text}\n`;

  fs.appendFileSync("logs.txt", logLine);

  console.log("LOG RECEIVED:", text);
  res.json({ status: "Log saved" });
});

// View logs
app.get("/logs", (req, res) => {
  if (!fs.existsSync("logs.txt")) {
    return res.json([]);
  }

  const logs = fs.readFileSync("logs.txt", "utf8");
  res.type("text/plain").send(logs);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

