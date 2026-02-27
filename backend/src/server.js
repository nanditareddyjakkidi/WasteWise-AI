import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { env } from './config/env.js';
import { setSocket } from './services/notificationService.js';

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: env.frontendUrl },
});

setSocket(io);

io.on('connection', (socket) => {
  socket.emit('connected', { message: 'WasteWise realtime channel connected' });
});

server.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`WasteWise backend running on port ${env.port}`);
});
