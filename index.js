const express = require('express');
const app = express();

const logs = [];

app.use(express.json());


app.get('/add-test-log', (req, res) => {
  logs.push({
    service: "auth",
    level: "info",
    message: "Test log from browser",
    timestamp: new Date().toString()
  });

  res.send("Test log added");
});

const allowedLevels = ["info", "warn", "error"];


app.post('/logs', (req, res) => {
  const { service, level, message, timestamp } = req.body;

  if (!service || !level || !message) {
    return res.status(400).json({ error: "Missing  fields" });
  }

  if (!allowedLevels.includes(level)) {
    return res.status(400).json({ error: "Invalid log " });
  }

  const logEntry = {
    service,
    level,
    message,
    timestamp: new Date().toString()
  };

  logs.push(logEntry);

  res.json({
    status: 'success',
    message: 'Log stored'
  });
});


app.get('/', (req, res) => {
  res.send("running");
});

app.get('/logs', (req, res) => {
  res.json(logs);
});


app.get('/logs/stats', (req, res) => {
  const stats = {
    info: 0,
    warn: 0,
    error: 0
  };

  for (let i = 0; i < logs.length; i++) {
    const level = logs[i].level;
    stats[level]++;
  }

  res.json(stats);
});


app.listen(3000, () => {
  console.log('Server running on port 3000');
});
