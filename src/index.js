import express from 'express';
import { WebSocketServer } from 'ws';

const app = express();
const PORT = process.env.PORT || 8080;

// Basic ping endpoint for load testing
app.get('/ping', (req, res) => {
  res.json({ status: 'ok' });
});

const server = app.listen(PORT, () => {
  console.log(`HTTP server listening on port ${PORT}`);
});

// WebSocket setup
const wss = new WebSocketServer({ server });
wss.on('connection', (ws) => {
  ws.on('message', (message) => {
    // Echo incoming messages back to the client
    ws.send(message);
  });
});