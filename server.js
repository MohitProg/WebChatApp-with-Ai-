/**
 * server.js — Minimal WebSocket Chat Server
 * Run: node server.js
 * Requires: npm install ws
 */

const http = require("http");
const WebSocket = require("ws");

const PORT = 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("WebSocket Chat Server is running.\n");
});

const wss = new WebSocket.Server({ server });

let clients = []; // Track connected clients



wss.on("connection", (ws) => {
  console.log("New client connected. Total:", wss.clients.size);

  // Assign a simple ID to each client
  ws.id = Date.now();
  clients.push(ws);
console.log("clients:", clients);
  // Notify all clients of the current user count
  broadcastUserCount();

  ws.on("message", (data) => {
    let message;
    try {
      message = JSON.parse(data);
    } catch {
      console.error("Invalid message format");
      return;
    }

    // Broadcast the message to ALL other connected clients
    const payload = JSON.stringify({
      type: "message",
      senderId: ws.id,
      senderName: message.senderName || "Anonymous",
      text: message.text,
      timestamp: new Date().toISOString(),
    });

    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    });
  });

  ws.on("close", () => {
    clients = clients.filter((c) => c !== ws);
    console.log("Client disconnected. Total:", wss.clients.size);
    broadcastUserCount();
  });

  ws.on("error", (err) => {
    console.error("WebSocket error:", err.message);
  });
});

function broadcastUserCount() {
  const payload = JSON.stringify({
    type: "userCount",
    count: wss.clients.size,
  });
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

server.listen(PORT, () => {
  console.log(`Chat server running at ws://localhost:${PORT}`);
});
