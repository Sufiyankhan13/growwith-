# 🚀 GrowWith Backend API

**Production-Ready Backend for the LinkedIn Competitor Platform**

## 📋 Overview

GrowWith Backend is a enterprise-grade Node.js API built to power the next-generation career development platform. Built with scalability, security, and performance in mind to compete with LinkedIn.

### 🎯 Key Features

- **JWT Authentication** with refresh tokens and OAuth support
- **PostgreSQL Database** with advanced indexing and partitioning
- **Redis Caching** for high-performance data access
- **GraphQL + REST** hybrid API architecture
- **Real-time WebSocket** communication
- **Comprehensive Logging** with structured data
- **Prometheus Metrics** for monitoring
- **Docker Support** for containerized deployment
- **TypeScript** for type safety and better DX

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Load Balancer                            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Express.js API                           │
│  ┌───────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────┐ │
│  │   Auth    │ │   Users     │ │    Jobs     │ │ WebSocket│ │
│  │  Routes   │ │   Routes    │ │   Routes    │ │  Server │ │
│  └───────────┘ └─────────────┘ └─────────────┘ └─────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Data Layer                               │
│  ┌───────────┐ ┌─────────────┐ ┌─────────────┐             │
│  │PostgreSQL │ │    Redis    │ │  File Store │             │
│  │(Primary)  │ │   (Cache)   │ │   (S3/CDN)  │             │
│  └───────────┘ └─────────────┘ └─────────────┘             │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ and npm 9+
- **PostgreSQL** 15+
- **Redis** 7+
- **Git**

### 1. Setup Environment

```bash
# Clone the repository
git clone <repository-url>
cd growwith/backend

# Install dependencies
npm install

# Setup development environment
npm run setup:dev
```

### 2. Configure Environment

```bash
# Edit .env file with your database credentials
DATABASE_URL=postgresql://username:password@localhost:5432/growwith_dev
REDIS_URL=redis://localhost:6379

# Update JWT secrets (use secure random strings in production)
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
JWT_REFRESH_SECRET=your-super-secret-refresh-key-different-from-jwt
```

### 3. Database Setup

```bash
# Run database migrations
npm run db:migrate

# Seed with sample data (optional)
npm run db:seed
```

### 4. Start Development Server

```bash
# Start with hot reload
npm run dev

# Or build and start
npm run build
npm start
```

## 📡 API Endpoints

### Authentication
```
POST   /api/v1/auth/register     - Register new user
POST   /api/v1/auth/login        - Login user
POST   /api/v1/auth/logout       - Logout user
POST   /api/v1/auth/refresh      - Refresh access token
POST   /api/v1/auth/forgot-password - Request password reset
POST   /api/v1/auth/reset-password  - Reset password
GET    /api/v1/auth/me          - Get current user profile
```

### Users
```
GET    /api/v1/users/search      - Search users
GET    /api/v1/users/:userId     - Get user profile
PUT    /api/v1/users/:userId/profile - Update profile
GET    /api/v1/users/:userId/skills  - Get user skills
POST   /api/v1/users/:userId/skills  - Add skill
```

### Jobs
```
GET    /api/v1/jobs              - Search jobs (public)
GET    /api/v1/jobs/:jobId       - Get job details (public)
POST   /api/v1/jobs              - Create job (recruiters only)
PUT    /api/v1/jobs/:jobId       - Update job
POST   /api/v1/jobs/:jobId/apply - Apply to job
```

### System
```
GET    /health                   - Health check
GET    /metrics                  - Prometheus metrics  
GET    /graphql                  - GraphQL playground
```

## 🗄️ Database Schema

### Core Tables

- **users** - User accounts and authentication
- **user_profiles** - User profile information
- **user_sessions** - JWT session management
- **oauth_accounts** - OAuth provider accounts
- **skills** - Skills catalog
- **user_skills** - User skills with proficiency
- **companies** - Company profiles
- **jobs** - Job postings
- **job_applications** - Job applications
- **work_experience** - User work history
- **education** - User education
- **certifications** - User certifications

### Indexes and Performance

- Optimized indexes for search queries
- Partitioning for large tables
- Connection pooling for high concurrency
- Read replicas support

## 🔐 Security Features

### Authentication
- **JWT tokens** with expiration
- **Refresh tokens** for session management
- **OAuth 2.0** integration (Google, LinkedIn, GitHub)
- **Password hashing** with bcrypt
- **Session management** with Redis

### Authorization
- **Role-based access control** (RBAC)
- **Resource ownership** validation
- **Rate limiting** per user/IP
- **CORS** protection

### Data Protection
- **Input validation** with Zod schemas
- **SQL injection** prevention
- **XSS protection** with helmet
- **Encrypted sensitive data**

## 📊 Monitoring & Observability

### Metrics
- **Prometheus metrics** collection
- **Business metrics** (registrations, applications)
- **Performance metrics** (response times, errors)
- **Custom dashboards** with Grafana

### Logging
- **Structured logging** with Winston
- **Request/response logging**
- **Error tracking** and alerting
- **Performance monitoring**

### Health Checks
- **Database connectivity**
- **Redis availability**
- **Memory usage**
- **External dependencies**

## 🐳 Docker Deployment

### Development with Docker Compose
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop services
docker-compose down
```

### Production Deployment
```bash
# Build production image
docker build -t growwith/api .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=$DATABASE_URL \
  -e REDIS_URL=$REDIS_URL \
  growwith/api
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run tests in watch mode
npm run test:watch
```

## 📦 Available Scripts

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm start           # Start production server
npm run db:migrate  # Run database migrations
npm run db:rollback # Rollback last migration
npm run db:seed     # Seed database with sample data
npm test            # Run tests
npm run lint        # Run ESLint
npm run lint:fix    # Fix ESLint errors
npm run setup:dev   # Setup development environment
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | development |
| `PORT` | Server port | 3000 |
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `REDIS_URL` | Redis connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_REFRESH_SECRET` | JWT refresh token secret | Required |
| `FRONTEND_URL` | Frontend application URL | http://localhost:5173 |
| `LOG_LEVEL` | Logging level | info |

See `env.example` for complete configuration options.

## 🏗️ Development Guidelines

### Code Style
- **TypeScript** strict mode enabled
- **ESLint** with custom rules
- **Prettier** for code formatting
- **Conventional Commits** for git messages

### Database
- Use **migrations** for schema changes
- Always add **indexes** for query optimization
- Use **transactions** for data consistency
- Document **complex queries**

### API Design
- Follow **REST conventions**
- Use **consistent error responses**
- Implement **proper status codes**
- Add **request validation**

### Testing
- Write **unit tests** for services
- Add **integration tests** for APIs
- Use **mocks** for external dependencies
- Maintain **high test coverage**

## 🚀 Production Checklist

- [ ] Update all environment variables
- [ ] Configure secure JWT secrets
- [ ] Set up SSL/TLS certificates
- [ ] Configure rate limiting
- [ ] Set up database backups
- [ ] Configure monitoring alerts
- [ ] Set up log aggregation
- [ ] Configure auto-scaling
- [ ] Test disaster recovery

## 📈 Performance Optimization

### Database
- Connection pooling (2-20 connections)
- Read replicas for scaling
- Query optimization and indexing
- Database partitioning for large tables

### Caching
- Redis for session and data caching
- CDN for static assets
- Application-level caching
- Cache invalidation strategies

### API
- Response compression
- Request/response size limits
- Async processing for heavy operations
- Rate limiting and throttling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📞 Support

- **Documentation**: See `/docs` directory
- **Issues**: GitHub Issues
- **Architecture**: `SYSTEM_ARCHITECTURE.md`
- **Platform Guide**: `GROWWITH_PLATFORM_DOCUMENTATION.md`

## 📄 License

MIT License - see `LICENSE` file for details.

---

**Built with ❤️ by the GrowWith Team**