import { knex, Knex } from 'knex';
import { config } from '@/config/environment';
import { logger } from '@/utils/logger';

// Database configuration
const dbConfig: Knex.Config = {
  client: 'postgresql',
  connection: config.database.url,
  pool: {
    min: config.database.pool.min,
    max: config.database.pool.max,
    acquireTimeoutMillis: 30000,
    createTimeoutMillis: 30000,
    destroyTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
    reapIntervalMillis: 1000,
    createRetryIntervalMillis: 100,
  },
  migrations: {
    directory: './migrations',
    tableName: 'knex_migrations',
    extension: 'ts',
    loadExtensions: ['.ts'],
  },
  seeds: {
    directory: './seeds',
    extension: 'ts',
    loadExtensions: ['.ts'],
  },
  asyncStackTraces: !config.isProduction,
  debug: config.isDevelopment,
};

// Create database instance
export const db = knex(dbConfig);

// Database connection function
export async function connectDatabase(): Promise<void> {
  try {
    // Test database connection
    await db.raw('SELECT 1+1 as result');
    
    // Run pending migrations
    const [batchNo, migrationLog] = await db.migrate.latest();
    
    if (migrationLog.length > 0) {
      logger.info(`Batch ${batchNo} run: ${migrationLog.length} migrations`, {
        migrations: migrationLog,
      });
    } else {
      logger.info('Database is already up to date');
    }
    
    logger.info('Database connected successfully');
  } catch (error) {
    logger.error('Failed to connect to database:', error);
    throw error;
  }
}

// Database health check
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    await db.raw('SELECT 1');
    return true;
  } catch (error) {
    logger.error('Database health check failed:', error);
    return false;
  }
}

// Graceful database shutdown
export async function closeDatabaseConnection(): Promise<void> {
  try {
    await db.destroy();
    logger.info('Database connection closed');
  } catch (error) {
    logger.error('Error closing database connection:', error);
  }
}

// Database transaction helper
export async function withTransaction<T>(
  callback: (trx: Knex.Transaction) => Promise<T>
): Promise<T> {
  return db.transaction(callback);
}

// Export knex instance as default
export default db;