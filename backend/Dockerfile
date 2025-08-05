# Multi-stage Dockerfile for production-ready Node.js application

# Stage 1: Build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Install build dependencies
RUN apk add --no-cache python3 make g++

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Stage 2: Production stage
FROM node:20-alpine AS production

# Create app directory
WORKDIR /app

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S growwith -u 1001

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Copy built application from builder stage
COPY --from=builder --chown=growwith:nodejs /app/dist ./dist
COPY --from=builder --chown=growwith:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=growwith:nodejs /app/package*.json ./

# Create logs directory
RUN mkdir -p logs && chown growwith:nodejs logs

# Switch to non-root user
USER growwith

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) }).on('error', () => process.exit(1))"

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start the application
CMD ["node", "dist/server.js"]

# Labels for better container management
LABEL maintainer="GrowWith Team <dev@growwith.com>"
LABEL description="GrowWith Backend API Server"
LABEL version="1.0.0"