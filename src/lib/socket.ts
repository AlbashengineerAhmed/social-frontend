import { io, Socket } from 'socket.io-client';
import { API_BASE_URL } from './config';

let socket: Socket | null = null;

export const getSocket = (userId?: string): Socket => {
  if (!socket) {
    socket = io(API_BASE_URL, {
      autoConnect: true,
      transports: ['polling', 'websocket'],
    });

    socket.on('connect', () => {
      if (userId) {
        socket?.emit('register_user', userId);
      }
    });
  } else if (userId && socket.connected) {
    socket.emit('register_user', userId);
  }

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

