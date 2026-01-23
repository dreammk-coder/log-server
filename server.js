const express = require("express");
const app = express();

app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Log Server is Running ✅");
});

// POST LOG
app.post("/log", (req, res) => {
  console.log("BODY:", req.body);

  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text missing" });
  }

  res.json({
    success: true,
    received: text,
  });
});

// VIEW LOGS (TEMP TEST)
app.get("/logs", (req, res) => {
  res.json({ status: "Logs endpoint working" });
});

// RENDER REQUIRED
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
