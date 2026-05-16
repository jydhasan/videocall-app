# 📹 VideoLink — Simple Video Calling App

A beginner-friendly video calling web app built with **Node.js**, **Socket.io**, and **WebRTC**.

---

## 🚀 How to Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
node server.js
```

### 3. Open your browser
```
http://localhost:3000
```

---

## 📞 How to Make a Call

1. **Person A** opens the app → clicks **"Create New Room"** → copies the Room ID
2. **Person B** opens the app → pastes the Room ID → clicks **"Join"**
3. Both accept camera/mic permissions → video call starts automatically!

---

## 🧠 How it Works (for beginners)

```
Person A                   Server (Node.js)              Person B
   |                            |                             |
   |-- join-room "ABC123" ----> |                             |
   |                            |                             |
   |                            | <-- join-room "ABC123" -----|
   |                            |                             |
   | <-- user-joined (B's ID) --|                             |
   |                            |                             |
   |-- offer (SDP) -----------> | -- offer (SDP) -----------> |
   |                            |                             |
   | <-- answer (SDP) --------- | <-- answer (SDP) ----------|
   |                            |                             |
   |--- ICE candidates -------> | --- ICE candidates -------> |
   |                            |                             |
   |<========= Direct Peer-to-Peer Video Stream =============>|
```

**Three technologies at work:**

| Technology | Role |
|---|---|
| **Express** | Serves the HTML page |
| **Socket.io** | Passes signaling messages between peers |
| **WebRTC** | Handles the actual video/audio stream (browser built-in) |

---

## 📁 File Structure

```
videocall-app/
├── server.js          ← Node.js server (signaling)
├── package.json       ← Dependencies
└── public/
    └── index.html     ← All frontend code (HTML + CSS + JS)
```

---

## 💡 Key Concepts

- **Signaling**: Browsers can't find each other directly. The server passes "offer/answer" messages so they can connect.
- **SDP (Session Description Protocol)**: A text description of the call capabilities (codecs, resolution, etc.)
- **ICE Candidates**: Network path options that WebRTC tries to use to connect peers.
- **STUN server**: A free Google server that helps browsers discover their public IP address.

---

## ⚠️ Notes

- Works best on **Chrome** or **Firefox**
- Camera/microphone permissions are required
- For calls across the internet (not just localhost), you'll need a **TURN server** (for users behind strict firewalls)
- Max **2 people** per room
