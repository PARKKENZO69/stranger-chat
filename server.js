// ============================================================
// Stranger Chat — Real server (optional, for live users)
// ------------------------------------------------------------
// Ekhon index.html DEMO bot mode e chole (ekai test kora jay).
// Real manush er sathe match korte chaile:
//   1) npm install
//   2) node server.js
//   3) index.html er SERVER_URL te "http://localhost:3000" bosan
//      ar Socket.io client load korun (README te details ache).
// Server ta: queue theke dujonke match kore, text + voice message
// relay kore, Next/Stop/Report handle kore. Chat/voice save kore na.
// (Camera/video nai — sudhu text ar voice.)
// ============================================================
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" }, maxHttpBufferSize: 5e6 });

app.use(express.static(__dirname));
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

let waiting = [];                 // [{id, interests:[]}]
const partners = new Map();       // socketId -> partnerSocketId
const reported = new Set();

function cleanQueue() {
  waiting = waiting.filter((w) => io.sockets.sockets.has(w.id) && !partners.has(w.id));
}
function findPartner(me) {
  cleanQueue();
  const idx = waiting.findIndex(
    (w) => w.id !== me.id && w.interests.some((i) => me.interests.includes(i))
  );
  const pick = idx >= 0 ? waiting.splice(idx, 1)[0] : waiting.shift();
  return pick || null;
}
function redact(text) {
  return String(text).slice(0, 500)
    .replace(/https?:\/\/[^\s]+/gi, "[hidden]")
    .replace(/www\.[^\s]+/gi, "[hidden]")
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[hidden]")
    .replace(/(\+?880|0)1[3-9]\d{8}/g, "[hidden]");
}

function pair(a, b) {
  partners.set(a.id, b.id);
  partners.set(b.id, a.id);
  io.to(a.id).emit("matched", { initiator: true });
  io.to(b.id).emit("matched", { initiator: false });
}

function disconnectBoth(socket, reason) {
  const pid = partners.get(socket.id);
  partners.delete(socket.id);
  if (pid && partners.has(pid)) {
    partners.delete(pid);
    io.to(pid).emit("partner-left", { reason });
  }
}

io.on("connection", (socket) => {
  socket.emit("online-count", io.engine.clientsCount);

  socket.on("find-partner", ({ interests = [] } = {}) => {
    disconnectBoth(socket, "next");
    const clean = interests.map((i) => String(i).toLowerCase().trim()).slice(0, 5);
    waiting = waiting.filter((w) => w.id !== socket.id);
    const partner = findPartner({ id: socket.id, interests: clean });
    if (partner && io.sockets.sockets.has(partner.id)) {
      pair({ id: socket.id }, partner);
    } else {
      if (partner) waiting.unshift(partner); // partner gone, requeue
      waiting.push({ id: socket.id, interests: clean });
      socket.emit("waiting");
    }
    io.emit("online-count", io.engine.clientsCount);
  });

  socket.on("message", (text) => {
    const pid = partners.get(socket.id);
    if (pid) io.to(pid).emit("message", redact(text)); // server save kore na, number/link hide kore
  });

  socket.on("typing", () => {
    const pid = partners.get(socket.id);
    if (pid) io.to(pid).emit("typing");
  });

  // Voice message: sudhu partner ke pathay, save kore na, size/duration check kore
  socket.on("voice", (data) => {
    const pid = partners.get(socket.id);
    if (!pid || !data || typeof data.audio !== "string") return;
    if (!data.audio.startsWith("data:audio") || data.audio.length > 2500000) return;
    const duration = Math.min(60, Math.max(0, Number(data.duration) || 0));
    io.to(pid).emit("voice", { audio: data.audio, duration });
  });

  socket.on("report", () => {
    reported.add(socket.id);
    disconnectBoth(socket, "reported");
  });

  socket.on("stop", () => disconnectBoth(socket, "stopped"));

  socket.on("disconnect", () => {
    waiting = waiting.filter((w) => w.id !== socket.id);
    disconnectBoth(socket, "disconnected");
    io.emit("online-count", io.engine.clientsCount);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Stranger Chat server cholche: http://localhost:${PORT}`));
