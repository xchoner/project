const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

// 🔥 Ավտոբուսներ
let buses = [
    { id: "A1", lat: 39.9598, lng: 44.5405, direction: 1 },
    { id: "B2", lat: 39.9565, lng: 44.5360, direction: 1 }
];

// 🔥 Ավտոմատ շարժում
setInterval(() => {

    buses.forEach(bus => {

        // 🔥 Կլոր շարժում (ավելի բնական)
        bus.lat += 0.0001 * Math.cos(Date.now() / 1000);
        bus.lng += 0.0001 * Math.sin(Date.now() / 1000);

        io.emit("bus-update", bus);
    });

}, 1000);

// 🔥 API
app.get("/api/buses", (req, res) => {
    res.json(buses);
});

// 🔥 WebSocket
io.on("connection", (socket) => {
    console.log("Client connected");
    socket.emit("init", buses);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
});