import { Request, Response, NextFunction } from 'express';
import promClient from 'prom-client';
import { logger } from '@/utils/logger';

// Create a Registry to register the metrics
const register = new promClient.Registry();

// Add default metrics
promClient.collectDefaultMetrics({
  register,
  prefix: 'growwith_',
});

// HTTP request duration histogram
const httpRequestDuration = new promClient.Histogram({
  name: 'growwith_http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10],
  registers: [register],
});

// HTTP request counter
const httpRequestsTotal = new promClient.Counter({
  name: 'growwith_http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register],
});

// Active users gauge
const activeUsersGauge = new promClient.Gauge({
  name: 'growwith_active_users_total',
  help: 'Number of currently active users',
  registers: [register],
});

// Database connections gauge
const databaseConnectionsGauge = new promClient.Gauge({
  name: 'growwith_database_connections_active',
  help: 'Number of active database connections',
  registers: [register],
});

// Redis connections gauge
const redisConnectionsGauge = new promClient.Gauge({
  name: 'growwith_redis_connections_active',
  help: 'Number of active Redis connections',
  registers: [register],
});

// Business metrics
const jobApplicationsCounter = new promClient.Counter({
  name: 'growwith_job_applications_total',
  help: 'Total number of job applications submitted',
  labelNames: ['company_id', 'job_type'],
  registers: [register],
});

const userRegistrationsCounter = new promClient.Counter({
  name: 'growwith_user_registrations_total',
  help: 'Total number of user registrations',
  labelNames: ['user_type', 'registration_method'],
  registers: [register],
});

const expertSessionsCounter = new promClient.Counter({
  name: 'growwith_expert_sessions_total',
  help: 'Total number of expert sessions booked',
  labelNames: ['expert_id', 'session_type'],
  registers: [register],
});

const jobViewsCounter = new promClient.Counter({
  name: 'growwith_job_views_total',
  help: 'Total number of job views',
  labelNames: ['job_id', 'user_type'],
  registers: [register],
});

// Error counters
const errorsCounter = new promClient.Counter({
  name: 'growwith_errors_total',
  help: 'Total number of errors',
  labelNames: ['error_code', 'error_type'],
  registers: [register],
});

// API response times by endpoint
const apiResponseTime = new promClient.Histogram({
  name: 'growwith_api_response_time_seconds',
  help: 'API response time in seconds',
  labelNames: ['endpoint', 'method'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5],
  registers: [register],
});

// Cache hit/miss metrics
const cacheOperations = new promClient.Counter({
  name: 'growwith_cache_operations_total',
  help: 'Total cache operations',
  labelNames: ['operation', 'result'],
  registers: [register],
});

// Metrics middleware
export const metricsMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();
  
  // Skip metrics collection for the metrics endpoint itself
  if (req.path === '/metrics') {
    return next();
  }

  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    const route = req.route?.path || req.path;
    const method = req.method;
    const statusCode = res.statusCode.toString();

    // Record HTTP metrics
    httpRequestDuration.observe(
      { method, route, status_code: statusCode },
      duration
    );

    httpRequestsTotal.inc({
      method,
      route,
      status_code: statusCode,
    });

    // Record API response time for specific endpoints
    if (req.path.startsWith('/api/')) {
      apiResponseTime.observe(
        { endpoint: route, method },
        duration
      );
    }

    // Log slow requests
    if (duration > 1) {
      logger.warn('Slow request detected', {
        method,
        route,
        duration: `${duration}s`,
        statusCode,
        userId: req.user?.userId,
      });
    }
  });

  next();
};

// Metrics service class
export class MetricsService {
  // Update active users count
  static setActiveUsers(count: number): void {
    activeUsersGauge.set(count);
  }

  // Update database connections
  static setDatabaseConnections(count: number): void {
    databaseConnectionsGauge.set(count);
  }

  // Update Redis connections
  static setRedisConnections(count: number): void {
    redisConnectionsGauge.set(count);
  }

  // Record job application
  static recordJobApplication(companyId: string, jobType: string): void {
    jobApplicationsCounter.inc({ company_id: companyId, job_type: jobType });
  }

  // Record user registration
  static recordUserRegistration(userType: string, method: string): void {
    userRegistrationsCounter.inc({ user_type: userType, registration_method: method });
  }

  // Record expert session booking
  static recordExpertSession(expertId: string, sessionType: string): void {
    expertSessionsCounter.inc({ expert_id: expertId, session_type: sessionType });
  }

  // Record job view
  static recordJobView(jobId: string, userType: string = 'anonymous'): void {
    jobViewsCounter.inc({ job_id: jobId, user_type: userType });
  }

  // Record error
  static recordError(errorCode: string, errorType: string): void {
    errorsCounter.inc({ error_code: errorCode, error_type: errorType });
  }

  // Record cache operation
  static recordCacheOperation(operation: 'get' | 'set' | 'del', result: 'hit' | 'miss' | 'success'): void {
    cacheOperations.inc({ operation, result });
  }

  // Get metrics registry
  static getRegister(): promClient.Registry {
    return register;
  }

  // Get metrics as string
  static async getMetrics(): Promise<string> {
    return register.metrics();
  }

  // Clear all metrics (useful for testing)
  static clearMetrics(): void {
    register.clear();
  }

  // Custom business metrics
  static createCustomCounter(name: string, help: string, labelNames?: string[]): promClient.Counter {
    return new promClient.Counter({
      name: `growwith_${name}`,
      help,
      labelNames,
      registers: [register],
    });
  }

  static createCustomGauge(name: string, help: string, labelNames?: string[]): promClient.Gauge {
    return new promClient.Gauge({
      name: `growwith_${name}`,
      help,
      labelNames,
      registers: [register],
    });
  }

  static createCustomHistogram(
    name: string, 
    help: string, 
    labelNames?: string[], 
    buckets?: number[]
  ): promClient.Histogram {
    return new promClient.Histogram({
      name: `growwith_${name}`,
      help,
      labelNames,
      buckets,
      registers: [register],
    });
  }
}

// Export the register for use in server
export { register };