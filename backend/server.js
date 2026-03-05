
// const express = require("express");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");
// require("dotenv").config();

// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, {
//   cors: { origin: "*" }
// });

// app.use(cors());
// app.use(express.json());

// const queueRoutes = require("./routes/queueRoutes")(io);
// app.use("/", queueRoutes);

// server.listen(process.env.PORT, () =>
//   console.log("🚀 Server running on port 5000")
// );
// ==============================
// server.js
// ==============================
//today pop-up
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const app = express();
const server = http.createServer(app);

// ✅ Socket.io Setup (Global Notifications)
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

app.use(cors());
app.use(express.json());

// ✅ Make io available in routes
const queueRoutes = require("./routes/queueRoutes")(io);
app.use("/", queueRoutes);

// ✅ Optional: Log when user connects (Professional touch)
io.on("connection", (socket) => {
  console.log("🔌 Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});