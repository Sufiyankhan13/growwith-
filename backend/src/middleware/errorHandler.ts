import { Request, Response, NextFunction } from 'express';
import { logger } from '@/utils/logger';
import { config } from '@/config/environment';

// Custom error class
export class AppError extends Error {
  public statusCode: number;
  public code: string;
  public isOperational: boolean;
  public details?: any;

  constructor(
    message: string,
    statusCode: number = 500,
    code: string = 'INTERNAL_ERROR',
    isOperational: boolean = true,
    details?: any
  ) {
    super(message);
    
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;
    this.details = details;

    // Ensure the name of this error is the same as the class name
    this.name = this.constructor.name;

    // This clips the constructor invocation from the stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

// Validation error
export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super(message, 400, 'VALIDATION_ERROR', true, details);
  }
}

// Not found error
export class NotFoundError extends AppError {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}

// Unauthorized error
export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

// Forbidden error
export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super(message, 403, 'FORBIDDEN');
  }
}

// Conflict error
export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409, 'CONFLICT');
  }
}

// Rate limit error
export class RateLimitError extends AppError {
  constructor(message: string = 'Rate limit exceeded') {
    super(message, 429, 'RATE_LIMIT_EXCEEDED');
  }
}

// Database error handler
const handleDatabaseError = (error: any): AppError => {
  if (error.code === '23505') {
    // Unique constraint violation
    const match = error.detail?.match(/Key \((.+)\)=\((.+)\) already exists/);
    const field = match ? match[1] : 'field';
    return new ConflictError(`${field} already exists`);
  }

  if (error.code === '23503') {
    // Foreign key constraint violation
    return new ValidationError('Invalid reference to related resource');
  }

  if (error.code === '23502') {
    // Not null constraint violation
    const field = error.column || 'required field';
    return new ValidationError(`${field} is required`);
  }

  if (error.code === '22001') {
    // String data too long
    return new ValidationError('Input data too long');
  }

  if (error.code === '23514') {
    // Check constraint violation
    return new ValidationError('Invalid data format');
  }

  // Generic database error
  return new AppError('Database error', 500, 'DATABASE_ERROR');
};

// JWT error handler
const handleJWTError = (error: any): AppError => {
  if (error.name === 'JsonWebTokenError') {
    return new UnauthorizedError('Invalid token');
  }

  if (error.name === 'TokenExpiredError') {
    return new UnauthorizedError('Token expired');
  }

  if (error.name === 'NotBeforeError') {
    return new UnauthorizedError('Token not active');
  }

  return new UnauthorizedError('Authentication failed');
};

// Validation error handler (for libraries like Joi, Zod)
const handleValidationError = (error: any): AppError => {
  if (error.name === 'ZodError') {
    const details = error.errors.map((err: any) => ({
      field: err.path.join('.'),
      message: err.message,
      code: err.code,
    }));

    return new ValidationError('Validation failed', details);
  }

  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors || {}).map((err: any) => ({
      field: err.path,
      message: err.message,
    }));

    return new ValidationError('Validation failed', details);
  }

  return new ValidationError(error.message);
};

// Main error handler middleware
export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let appError: AppError;

  // Convert known errors to AppError
  if (error instanceof AppError) {
    appError = error;
  } else if (error.code && error.code.startsWith('23')) {
    // PostgreSQL errors
    appError = handleDatabaseError(error);
  } else if (error.name && error.name.includes('Token')) {
    // JWT errors
    appError = handleJWTError(error);
  } else if (error.name === 'ZodError' || error.name === 'ValidationError') {
    // Validation errors
    appError = handleValidationError(error);
  } else if (error.type === 'entity.parse.failed') {
    // JSON parsing error
    appError = new ValidationError('Invalid JSON in request body');
  } else if (error.code === 'LIMIT_FILE_SIZE') {
    // File upload error
    appError = new ValidationError('File size too large');
  } else if (error.code === 'ECONNREFUSED') {
    // Database connection error
    appError = new AppError('Service temporarily unavailable', 503, 'SERVICE_UNAVAILABLE');
  } else {
    // Unknown error
    appError = new AppError(
      config.isProduction ? 'Internal server error' : error.message,
      500,
      'INTERNAL_ERROR',
      false
    );
  }

  // Log error
  const logData = {
    error: {
      message: appError.message,
      code: appError.code,
      statusCode: appError.statusCode,
      stack: appError.stack,
      details: appError.details,
    },
    request: {
      method: req.method,
      url: req.url,
      headers: req.headers,
      body: req.body,
      params: req.params,
      query: req.query,
      userId: req.user?.userId,
      sessionId: req.sessionId,
      ip: req.ip,
    },
  };

  if (appError.statusCode >= 500) {
    logger.error('Server error:', logData);
  } else if (appError.statusCode >= 400) {
    logger.warn('Client error:', logData);
  }

  // Send error response
  const errorResponse = {
    success: false,
    error: {
      code: appError.code,
      message: appError.message,
      ...(appError.details && { details: appError.details }),
      ...(config.isDevelopment && { stack: appError.stack }),
    },
    timestamp: new Date().toISOString(),
    path: req.url,
    method: req.method,
  };

  res.status(appError.statusCode).json(errorResponse);
};

// 404 handler
export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.url} not found`,
    },
    timestamp: new Date().toISOString(),
  });
};

// Async error wrapper
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};