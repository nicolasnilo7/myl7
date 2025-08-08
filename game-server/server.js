// scaffold server.js - placeholder
const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));

// Placeholder endpoints from OpenAPI
app.post('/auth/steam', (req, res) => {
  // Implement Steam OAuth flow here
  res.json({ token: "demo-token" });
});
app.get('/cards', (req, res) => {
  res.json({ cards: [] });
});
app.post('/deck', (req, res) => {
  // Validate deck (50 cartas)
  res.json({ ok: true });
});
app.post('/matchmaking/join', (req, res) => {
  res.json({ queued: true });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Game server scaffold listening on', port));
