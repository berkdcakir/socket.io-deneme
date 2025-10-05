const express = require("express");
const axios = require("axios");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server); // <== socket io burada express'e bağlanıyor
const PORT = 3000;

app.use(express.static("public"));

let lastData = null;

async function pullAndBroadcast() {
  try {
    const res = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price",
      { params: { ids: "bitcoin,ethereum", vs_currencies: "usd" } }
    );
    lastData = res.data;
    io.emit("prices", lastData);
    console.log("Veri gönderildi:", lastData);
  } catch (e) {
    console.error("API hatası:", e.message);
    if (lastData) io.emit("prices", lastData);
  }
}

io.on("connection", (socket) => {
  console.log("Yeni socket bağlantısı:", socket.id);
  if (lastData) socket.emit("prices", lastData);
});

setInterval(pullAndBroadcast, 20000);
pullAndBroadcast();

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
