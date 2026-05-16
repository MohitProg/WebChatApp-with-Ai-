# Chattr — Minimal WebSocket Chat

A lightweight, real-time one-to-one (and multi-user room) chat app built with
pure HTML, CSS, vanilla JavaScript, and Node.js WebSockets.

---

## Project Structure

```
chat-app/
├── index.html   ← Frontend (open in browser)
└── server.js    ← Backend WebSocket server (Node.js)
```

---

## Setup & Run

### 1. Install dependency
```bash
npm install ws
```

### 2. Start the server
```bash
node server.js
```
You'll see: `Chat server running at ws://localhost:8080`

### 3. Open the frontend
Open `index.html` in **two or more browser tabs/windows**.

Enter different names in each tab → start chatting in real time!

---

## Features
- ✅ Real-time messaging via WebSockets
- ✅ Live user count in the header
- ✅ Message timestamps
- ✅ Auto-reconnect if connection drops
- ✅ Dark, minimal UI with smooth animations
- ✅ Fully responsive (mobile-friendly)
- ✅ Zero dependencies on the frontend (pure HTML/CSS/JS)

---

## How it works

1. `server.js` creates an HTTP + WebSocket server on port 8080.
2. Each browser tab connects as a WebSocket client.
3. When a message is sent, the server **broadcasts** it to all OTHER clients.
4. The sender sees their own message rendered immediately (no echo from server).
5. The server tracks client count and broadcasts it on every connect/disconnect.

---

## Customising

| What | Where |
|------|-------|
| Change port | `const PORT = 8080` in `server.js` |
| Change WS URL | `const WS_URL = "ws://localhost:8080"` in `index.html` |
| Colours / fonts | CSS variables at the top of `<style>` in `index.html` |
