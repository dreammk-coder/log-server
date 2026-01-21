const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// store logs in memory (for now)
let logs = [];

// receive data from app
app.post("/log", (req, res) => {
  const text = req.body.text;
  const time = new Date().toISOString();

  logs.push({ text, time });

  console.log("RECEIVED FROM APP:", text);
  res.json({ success: true });
});

// view logs
app.get("/logs", (req, res) => {
  res.json(logs);
});

// 🔴 VERY IMPORTANT FOR RENDER
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port", PORT);
});
