const express = require("express");
const app = express();

app.use(express.json());

const logs = [];

/* HOME */
app.get("/", (req, res) => {
  res.send("Log Server is Running ✅");
});

/* RECEIVE LOG */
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
  console.log("📩 LOG:", entry);

  res.json({ success: true });
});

/* VIEW LOGS */
app.get("/logs", (req, res) => {
  res.json(logs);
});

/* IMPORTANT FOR RENDER */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


