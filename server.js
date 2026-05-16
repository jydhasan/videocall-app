// server.js — Simple Video Call Server
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from the "public" folder
app.use(express.static("public"));

// Track rooms: roomId -> list of socket IDs
const rooms = {};

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  // ---------- JOIN ROOM ----------
  socket.on("join-room", (roomId) => {
    // Initialize room if it doesn't exist
    if (!rooms[roomId]) rooms[roomId] = [];

    const room = rooms[roomId];

    // Max 2 people per room
    if (room.length >= 2) {
      socket.emit("room-full");
      return;
    }

    // Add user to room
    room.push(socket.id);
    socket.join(roomId);
    socket.roomId = roomId;

    console.log(`👥 ${socket.id} joined room: ${roomId} (${room.length}/2)`);

    // Tell the new user who is already in the room
    socket.emit("room-joined", { roomId, users: room });

    // Tell everyone else a new user joined
    socket.to(roomId).emit("user-joined", socket.id);
  });

  // ---------- WebRTC SIGNALING ----------
  // Relay the offer to the other peer
  socket.on("offer", ({ to, offer }) => {
    io.to(to).emit("offer", { from: socket.id, offer });
  });

  // Relay the answer to the other peer
  socket.on("answer", ({ to, answer }) => {
    io.to(to).emit("answer", { from: socket.id, answer });
  });

  // Relay ICE candidates (these help peers find each other)
  socket.on("ice-candidate", ({ to, candidate }) => {
    io.to(to).emit("ice-candidate", { from: socket.id, candidate });
  });

  // ---------- DISCONNECT ----------
  socket.on("disconnect", () => {
    const roomId = socket.roomId;
    if (roomId && rooms[roomId]) {
      // Remove user from room
      rooms[roomId] = rooms[roomId].filter((id) => id !== socket.id);

      // If room is now empty, delete it
      if (rooms[roomId].length === 0) {
        delete rooms[roomId];
        console.log(`🗑️  Room ${roomId} deleted (empty)`);
      } else {
        // Notify the remaining user
        socket.to(roomId).emit("user-left", socket.id);
        console.log(`👋 ${socket.id} left room: ${roomId}`);
      }
    }
    console.log("❌ User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`\n🚀 Video call server running!`);
  console.log(`🌐 Open http://localhost:${PORT} in your browser\n`);
});
