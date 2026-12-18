const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
const ROOM_CODE = process.env.ROOM_CODE;
if (!ROOM_CODE) console.warn('Set ROOM_CODE in your hosting environment.');

app.use(express.static('public'));
app.get('/health', (_req, res) => res.json({ ok: true }));

io.on('connection', socket => {
  socket.on('join', code => {
    if (!ROOM_CODE || code !== ROOM_CODE) {
      socket.emit('denied');
      return;
    }
    const room = 'private-couple-room';
    const clients = io.sockets.adapter.rooms.get(room);
    if (clients && clients.size >= 2) {
      socket.emit('room-full');
      return;
    }
    socket.join(room);
    socket.data.allowed = true;
    socket.to(room).emit('peer-ready');
    socket.emit('joined', { peerPresent: !!(clients && clients.size === 1) });
  });

  for (const event of ['offer', 'answer', 'ice-candidate', 'call-request', 'call-ended']) {
    socket.on(event, payload => {
      if (socket.data.allowed) socket.to('private-couple-room').emit(event, payload);
    });
  }
  socket.on('disconnect', () => {
    if (socket.data.allowed) socket.to('private-couple-room').emit('peer-left');
  });
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`DuoCall server listening on ${port}`));
