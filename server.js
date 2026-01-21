const express = require("express");
const app = express();

app.use(express.json());

let logs = [];

app.post("/log", (req, res) => {
  const text = req.body.text;

  logs.push({
    text,
    time: new Date().toISOString(),
  });

  console.log("RECEIVED FROM APP:", text);
  res.json({ status: "ok" });
});

app.get("/logs", (req, res) => {
  res.json(logs);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
