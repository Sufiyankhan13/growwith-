import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';

import { config } from '@/config/environment';
import { logger } from '@/utils/logger';
import { connectDatabase } from '@/config/database';
import { connectRedis } from '@/config/redis';
import { setupGraphQL } from '@/graphql/server';
import { setupRoutes } from '@/routes';
import { setupWebSocket } from '@/websocket/server';
import { errorHandler } from '@/middleware/errorHandler';
import { metricsMiddleware } from '@/middleware/metrics';
import { authMiddleware } from '@/middleware/auth';
import { HealthService } from '@/services/HealthService';

class GrowWithServer {
  private app: express.Application;
  private server: any;
  private io: SocketServer;
  private healthService: HealthService;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.io = new SocketServer(this.server, {
      cors: {
        origin: config.frontend.url,
        methods: ['GET', 'POST'],
        credentials: true,
      },
    });
    this.healthService = new HealthService();
  }

  private setupMiddleware(): void {
    // Security middleware
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
        },
      },
    }));

    // CORS configuration
    this.app.use(cors({
      origin: config.frontend.url,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }));

    // Rate limiting
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // Limit each IP to 100 requests per windowMs
      message: 'Too many requests from this IP, please try again later.',
      standardHeaders: true,
      legacyHeaders: false,
    });
    this.app.use('/api/', limiter);

    // Logging
    this.app.use(morgan('combined', {
      stream: { write: (message) => logger.info(message.trim()) },
    }));

    // Body parsing
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Metrics collection
    this.app.use(metricsMiddleware);

    // Authentication middleware (applied to protected routes)
    this.app.use('/api/', authMiddleware);
  }

  private setupHealthChecks(): void {
    // Health check endpoint
    this.app.get('/health', async (req, res) => {
      try {
        const health = await this.healthService.checkOverallHealth();
        const statusCode = health.status === 'healthy' ? 200 : 503;
        res.status(statusCode).json(health);
      } catch (error) {
        logger.error('Health check failed:', error);
        res.status(503).json({ 
          status: 'error', 
          message: 'Health check failed',
          timestamp: new Date(),
        });
      }
    });

    // Readiness probe for Kubernetes
    this.app.get('/ready', async (req, res) => {
      try {
        await this.healthService.checkDatabase();
        await this.healthService.checkRedis();
        res.status(200).json({ status: 'ready', timestamp: new Date() });
      } catch (error) {
        logger.error('Readiness check failed:', error);
        res.status(503).json({ 
          status: 'not ready', 
          error: error.message,
          timestamp: new Date(),
        });
      }
    });

    // Metrics endpoint for Prometheus
    this.app.get('/metrics', async (req, res) => {
      try {
        const register = await import('prom-client');
        res.set('Content-Type', register.register.contentType);
        res.end(await register.register.metrics());
      } catch (error) {
        logger.error('Metrics collection failed:', error);
        res.status(500).json({ error: 'Failed to collect metrics' });
      }
    });
  }

  private setupRoutes(): void {
    // API version prefix
    this.app.use('/api/v1', setupRoutes());

    // GraphQL endpoint
    setupGraphQL(this.app);

    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.originalUrl} not found`,
        timestamp: new Date(),
      });
    });

    // Global error handler
    this.app.use(errorHandler);
  }

  private async connectServices(): Promise<void> {
    try {
      // Connect to PostgreSQL
      await connectDatabase();
      logger.info('Connected to PostgreSQL database');

      // Connect to Redis
      await connectRedis();
      logger.info('Connected to Redis cache');

      // Setup WebSocket server
      setupWebSocket(this.io);
      logger.info('WebSocket server initialized');

    } catch (error) {
      logger.error('Failed to connect to services:', error);
      throw error;
    }
  }

  public async start(): Promise<void> {
    try {
      // Setup middleware and routes
      this.setupMiddleware();
      this.setupHealthChecks();
      this.setupRoutes();

      // Connect to external services
      await this.connectServices();

      // Start the server
      const port = config.server.port;
      this.server.listen(port, () => {
        logger.info(`🚀 GrowWith API Server running on port ${port}`);
        logger.info(`📊 Health check: http://localhost:${port}/health`);
        logger.info(`📈 Metrics: http://localhost:${port}/metrics`);
        logger.info(`🎯 GraphQL: http://localhost:${port}/graphql`);
        logger.info(`🌍 Environment: ${config.environment}`);
      });

      // Graceful shutdown handling
      this.setupGracefulShutdown();

    } catch (error) {
      logger.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  private setupGracefulShutdown(): void {
    const shutdown = async (signal: string) => {
      logger.info(`Received ${signal}. Starting graceful shutdown...`);
      
      // Stop accepting new connections
      this.server.close(() => {
        logger.info('HTTP server closed');
      });

      // Close WebSocket connections
      this.io.close(() => {
        logger.info('WebSocket server closed');
      });

      // Close database connections
      // This will be implemented when we add the database connection

      // Exit process
      setTimeout(() => {
        logger.error('Forced shutdown due to timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGUSR2', () => shutdown('SIGUSR2')); // For nodemon
  }
}

// Start the server
if (require.main === module) {
  const server = new GrowWithServer();
  server.start().catch((error) => {
    logger.error('Failed to start server:', error);
    process.exit(1);
  });
}

export { GrowWithServer };