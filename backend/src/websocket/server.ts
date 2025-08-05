import { Server as SocketServer } from 'socket.io';
import { logger } from '@/utils/logger';
import { AuthService } from '@/services/AuthService';

export function setupWebSocket(io: SocketServer): void {
  const authService = new AuthService();

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      
      if (token) {
        const payload = await authService.verifyToken(token);
        socket.data.user = payload;
      }
      
      next();
    } catch (error) {
      logger.warn('WebSocket authentication failed:', error);
      next(); // Allow unauthenticated connections
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.data.user?.userId;
    
    logger.info('WebSocket connection established', {
      socketId: socket.id,
      userId,
    });

    // Join user room for private notifications
    if (userId) {
      socket.join(`user:${userId}`);
    }

    // Handle disconnection
    socket.on('disconnect', (reason) => {
      logger.info('WebSocket disconnected', {
        socketId: socket.id,
        userId,
        reason,
      });
    });

    // Placeholder event handlers
    socket.on('ping', () => {
      socket.emit('pong');
    });

    socket.on('join_room', (room) => {
      if (userId) {
        socket.join(room);
        logger.info('User joined room', { userId, room });
      }
    });

    socket.on('leave_room', (room) => {
      socket.leave(room);
      logger.info('User left room', { userId, room });
    });
  });

  logger.info('WebSocket server configured');
}