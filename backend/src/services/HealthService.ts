import { checkDatabaseHealth } from '@/config/database';
import { checkRedisHealth } from '@/config/redis';
import { logger } from '@/utils/logger';
import type { HealthCheck, HealthStatus } from '@/types/api';

export class HealthService {
  // Check overall system health
  async checkOverallHealth(): Promise<HealthCheck> {
    const startTime = Date.now();

    try {
      // Run all health checks in parallel
      const [database, redis, memory] = await Promise.allSettled([
        this.checkDatabase(),
        this.checkRedis(),
        this.checkMemoryUsage(),
      ]);

      // Determine overall status
      const checks = {
        database: this.getHealthStatusFromPromise(database),
        redis: this.getHealthStatusFromPromise(redis),
        memory: this.getHealthStatusFromPromise(memory),
      };

      const allHealthy = Object.values(checks).every(check => check.status === 'healthy');
      const anyUnhealthy = Object.values(checks).some(check => check.status === 'unhealthy');

      const status = allHealthy ? 'healthy' : anyUnhealthy ? 'unhealthy' : 'degraded';

      const healthCheck: HealthCheck = {
        status,
        timestamp: new Date(),
        checks,
        version: process.env.npm_package_version || '1.0.0',
        uptime: process.uptime(),
      };

      const duration = Date.now() - startTime;
      logger.info('Health check completed', {
        status,
        duration: `${duration}ms`,
        checks: Object.entries(checks).map(([name, check]) => ({
          name,
          status: check.status,
        })),
      });

      return healthCheck;
    } catch (error) {
      logger.error('Health check failed:', error);
      
      return {
        status: 'unhealthy',
        timestamp: new Date(),
        checks: {
          database: { status: 'unhealthy', timestamp: new Date(), error: 'Health check failed' },
          redis: { status: 'unhealthy', timestamp: new Date(), error: 'Health check failed' },
          memory: { status: 'unhealthy', timestamp: new Date(), error: 'Health check failed' },
        },
        version: process.env.npm_package_version || '1.0.0',
        uptime: process.uptime(),
      };
    }
  }

  // Check database health
  async checkDatabase(): Promise<HealthStatus> {
    const startTime = Date.now();
    
    try {
      const isHealthy = await checkDatabaseHealth();
      const duration = Date.now() - startTime;

      if (isHealthy) {
        return {
          status: 'healthy',
          timestamp: new Date(),
          metadata: {
            responseTime: `${duration}ms`,
          },
        };
      } else {
        return {
          status: 'unhealthy',
          timestamp: new Date(),
          error: 'Database connection failed',
          metadata: {
            responseTime: `${duration}ms`,
          },
        };
      }
    } catch (error) {
      const duration = Date.now() - startTime;
      
      return {
        status: 'unhealthy',
        timestamp: new Date(),
        error: error.message,
        metadata: {
          responseTime: `${duration}ms`,
        },
      };
    }
  }

  // Check Redis health
  async checkRedis(): Promise<HealthStatus> {
    const startTime = Date.now();
    
    try {
      const isHealthy = await checkRedisHealth();
      const duration = Date.now() - startTime;

      if (isHealthy) {
        return {
          status: 'healthy',
          timestamp: new Date(),
          metadata: {
            responseTime: `${duration}ms`,
          },
        };
      } else {
        return {
          status: 'unhealthy',
          timestamp: new Date(),
          error: 'Redis connection failed',
          metadata: {
            responseTime: `${duration}ms`,
          },
        };
      }
    } catch (error) {
      const duration = Date.now() - startTime;
      
      return {
        status: 'unhealthy',
        timestamp: new Date(),
        error: error.message,
        metadata: {
          responseTime: `${duration}ms`,
        },
      };
    }
  }

  // Check memory usage
  async checkMemoryUsage(): Promise<HealthStatus> {
    try {
      const usage = process.memoryUsage();
      const totalMemory = usage.heapTotal + usage.external;
      const usedMemory = usage.heapUsed;
      const memoryUsagePercent = (usedMemory / totalMemory) * 100;

      // Consider memory unhealthy if using more than 90% of heap
      const isHealthy = memoryUsagePercent < 90;

      return {
        status: isHealthy ? 'healthy' : 'unhealthy',
        timestamp: new Date(),
        ...(isHealthy ? {} : { error: 'High memory usage detected' }),
        metadata: {
          memoryUsagePercent: Math.round(memoryUsagePercent * 100) / 100,
          heapUsed: Math.round(usage.heapUsed / 1024 / 1024 * 100) / 100, // MB
          heapTotal: Math.round(usage.heapTotal / 1024 / 1024 * 100) / 100, // MB
          external: Math.round(usage.external / 1024 / 1024 * 100) / 100, // MB
          rss: Math.round(usage.rss / 1024 / 1024 * 100) / 100, // MB
        },
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date(),
        error: error.message,
      };
    }
  }

  // Check disk usage (if needed)
  async checkDiskUsage(): Promise<HealthStatus> {
    try {
      // This would require additional system calls
      // For now, return healthy
      return {
        status: 'healthy',
        timestamp: new Date(),
        metadata: {
          note: 'Disk usage check not implemented',
        },
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date(),
        error: error.message,
      };
    }
  }

  // Check external service dependencies
  async checkExternalServices(): Promise<HealthStatus> {
    try {
      // Check external APIs (OpenAI, payment providers, etc.)
      // For now, return healthy
      return {
        status: 'healthy',
        timestamp: new Date(),
        metadata: {
          note: 'External services check not implemented',
        },
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date(),
        error: error.message,
      };
    }
  }

  // Get detailed system information
  async getSystemInfo(): Promise<any> {
    const cpuUsage = process.cpuUsage();
    const memoryUsage = process.memoryUsage();

    return {
      node: {
        version: process.version,
        platform: process.platform,
        arch: process.arch,
        uptime: process.uptime(),
        pid: process.pid,
      },
      memory: {
        heapUsed: Math.round(memoryUsage.heapUsed / 1024 / 1024 * 100) / 100,
        heapTotal: Math.round(memoryUsage.heapTotal / 1024 / 1024 * 100) / 100,
        external: Math.round(memoryUsage.external / 1024 / 1024 * 100) / 100,
        rss: Math.round(memoryUsage.rss / 1024 / 1024 * 100) / 100,
        unit: 'MB',
      },
      cpu: {
        user: cpuUsage.user,
        system: cpuUsage.system,
        unit: 'microseconds',
      },
      environment: process.env.NODE_ENV,
      version: process.env.npm_package_version || '1.0.0',
    };
  }

  // Helper method to extract health status from Promise.allSettled result
  private getHealthStatusFromPromise(result: PromiseSettledResult<HealthStatus>): HealthStatus {
    if (result.status === 'fulfilled') {
      return result.value;
    } else {
      return {
        status: 'unhealthy',
        timestamp: new Date(),
        error: result.reason?.message || 'Health check failed',
      };
    }
  }
}