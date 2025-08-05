#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up GrowWith Backend Development Environment...\n');

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Created .env file from env.example');
  } else {
    console.log('⚠️  env.example not found, creating basic .env file...');
    
    const basicEnv = `# GrowWith Backend Environment Configuration
NODE_ENV=development
PORT=3000
API_VERSION=v1

# Frontend Configuration
FRONTEND_URL=http://localhost:5173

# Database Configuration (Update with your PostgreSQL credentials)
DATABASE_URL=postgresql://username:password@localhost:5432/growwith_dev

# Redis Configuration
REDIS_URL=redis://localhost:6379

# Authentication Secrets (CHANGE THESE IN PRODUCTION!)
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
JWT_REFRESH_SECRET=your-super-secret-refresh-key-different-from-jwt

# OAuth Configuration (Optional - for OAuth features)
# GOOGLE_CLIENT_ID=your-google-oauth-client-id
# GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret

# Email Configuration (Optional - for password reset)
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASSWORD=your-app-password

# Logging
LOG_LEVEL=info

# Security
BCRYPT_ROUNDS=12
CORS_ORIGIN=http://localhost:5173
`;
    
    fs.writeFileSync(envPath, basicEnv);
    console.log('✅ Created basic .env file');
  }
} else {
  console.log('ℹ️  .env file already exists');
}

// Create logs directory
const logsDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
  console.log('✅ Created logs directory');
}

// Create uploads directory for future file uploads
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('✅ Created uploads directory');
}

console.log('\n🎉 Development environment setup complete!\n');

console.log('📋 Next Steps:');
console.log('1. Update the DATABASE_URL in .env with your PostgreSQL credentials');
console.log('2. Update the REDIS_URL in .env with your Redis credentials'); 
console.log('3. Update JWT secrets in .env with secure random strings');
console.log('4. Install and start PostgreSQL and Redis servers');
console.log('5. Run: npm run db:migrate to create database tables');
console.log('6. Run: npm run dev to start the development server');

console.log('\n🔧 Available Commands:');
console.log('- npm run dev      : Start development server with hot reload');
console.log('- npm run build    : Build for production');
console.log('- npm run start    : Start production server');
console.log('- npm run db:migrate : Run database migrations');
console.log('- npm run db:seed  : Seed database with sample data');
console.log('- npm test         : Run tests');
console.log('- npm run lint     : Run linter');

console.log('\n🌐 Services:');
console.log('- API Server: http://localhost:3000');
console.log('- Health Check: http://localhost:3000/health');
console.log('- GraphQL Playground: http://localhost:3000/graphql');
console.log('- API Documentation: http://localhost:3000/api/v1');

console.log('\n📖 Documentation:');
console.log('- System Architecture: ../SYSTEM_ARCHITECTURE.md');
console.log('- Platform Documentation: ../GROWWITH_PLATFORM_DOCUMENTATION.md');
console.log('- Environment Variables: ./env.example');