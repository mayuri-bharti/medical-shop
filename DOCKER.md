# Docker Guide

Complete guide for running Medical Shop with Docker and Docker Compose.

## 📦 Prerequisites

- Docker 20.10+
- Docker Compose 2.0+
- 4GB+ RAM available for containers

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Docker Network                      │
│                                                         │
│  ┌──────────┐    ┌──────────┐                         │
│  │ Frontend │────│ Backend  │────┐                     │
│  │  :5173   │    │  :4000   │    │                     │
│  └──────────┘    └──────────┘    │                     │
│                                  │                     │
│                          ┌───────▼───────┬─────────┐   │
│                          │     Mongo     │  Redis  │   │
│                          │     :27017    │  :6379  │   │
│                          └───────────────┴─────────┘   │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Using Make Commands (Recommended)

```bash
# Development mode
make dev

# Production mode
make prod

# View logs
make logs

# Stop services
make down
```

### Using Docker Compose Directly

```bash
# Navigate to infra directory
cd infra

# Development mode
docker-compose --profile dev up --build

# Production mode
docker-compose --profile prod up --build

# Detached mode
docker-compose --profile prod up -d --build
```

## 📋 Service Details

### Backend (`medshop-backend`)
- **Port:** 4000
- **Health Check:** http://localhost:4000/api/health
- **Environment:** Node.js 20
- **Dependencies:** MongoDB, Redis

### Frontend Development (`medshop-frontend-dev`)
- **Port:** 5173 (Vite dev server)
- **Features:** Hot module reload, source maps

### Frontend Production (`medshop-frontend`)
- **Port:** 3000 (Nginx)
- **Features:** Optimized production build, static assets

### MongoDB (`medshop-mongo`)
- **Port:** 27017
- **Database:** medical-shop
- **Admin:** admin / password123 (change in production!)
- **Persistent Storage:** mongo_data volume

### Redis (`medshop-redis`)
- **Port:** 6379
- **Persistent Storage:** redis_data volume
- **Password:** redispassword123 (change in production!)

## 🔧 Configuration

### Environment Variables

Create `infra/.env` file:

```bash
# MongoDB
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=secure-password
MONGO_DATABASE=medical-shop

# Redis
REDIS_PASSWORD=secure-redis-password

# Backend
NODE_ENV=production
JWT_SECRET=your-jwt-secret-key

# Frontend
VITE_API_BASE_URL=http://localhost:4000/api

# CORS
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Volumes

- **mongo_data:** Persistent MongoDB data
- **mongo_config:** MongoDB configuration
- **redis_data:** Redis persistent storage

### Networks

- **medical-shop-network:** Bridge network for service communication

## 🛠️ Common Operations

### Development

```bash
# Start development environment
make dev

# View backend logs
make backend-logs

# Execute command in backend
make backend-exec

# Seed database
make seed

# Rebuild backend only
make rebuild-backend
```

### Production

```bash
# Start production environment
make prod

# Check status
make ps

# View all logs
make logs

# Stop services
make down
```

### Database Operations

```bash
# Seed database
make seed

# Connect to MongoDB
docker-compose exec mongo mongosh -u admin -p password123

# Backup MongoDB
docker-compose exec mongo mongodump --out=/backup --gzip

# Restore MongoDB
docker-compose exec mongo mongorestore --gzip /backup
```

### Debugging

```bash
# View backend logs
docker-compose logs -f backend

# View frontend logs
docker-compose logs -f frontend

# Check service health
docker-compose ps

# Inspect container
docker-compose exec backend sh

# Check network
docker network inspect infra_medical-shop-network
```

## 📊 Performance Optimization

### Resource Limits

Add to `infra/docker-compose.yml`:

```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M
```

### Caching Strategy

1. **Layer caching:** Optimized Dockerfile with proper COPY order
2. **Build cache:** npm packages cached in layers
3. **Volume mounts:** Development code mounted for hot reload

### Build Optimization

```bash
# Build without cache
docker-compose build --no-cache

# Build specific service
docker-compose build backend

# Use BuildKit for faster builds
DOCKER_BUILDKIT=1 docker-compose build
```

## 🔒 Security

### Production Checklist

- [ ] Change default MongoDB credentials
- [ ] Change default Redis password
- [ ] Use strong JWT_SECRET
- [ ] Enable SSL/TLS certificates
- [ ] Configure firewall rules
- [ ] Use secrets management
- [ ] Regular security updates
- [ ] Non-root user in containers

### Security Hardening

```yaml
# In docker-compose.yml
services:
  backend:
    read_only: true
    tmpfs:
      - /tmp
    security_opt:
      - no-new-privileges:true
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Check what's using the port
lsof -i :4000

# Stop conflicting service or change port in .env
```

### Container Won't Start

```bash
# Check logs
make logs

# Rebuild without cache
docker-compose build --no-cache

# Remove volumes
make clean
make up
```

### MongoDB Connection Issues

```bash
# Check MongoDB health
docker-compose exec mongo mongosh --eval "db.adminCommand('ping')"

# Check network connectivity
docker-compose exec backend ping mongo

# Verify credentials in .env
```

### Frontend Not Loading

```bash
# Check VITE_API_BASE_URL in frontend .env
# Verify CORS settings in backend
# Check browser console for errors
# Verify frontend container is running
docker-compose ps
```

### Build Failures

```bash
# Clear Docker build cache
docker builder prune

# Check disk space
df -h

# Review Dockerfile for errors
# Check .dockerignore excludes unnecessary files
```

## 📈 Scaling

### Horizontal Scaling

```yaml
# In docker-compose.yml
services:
  backend:
    deploy:
      replicas: 3
```

### Load Balancing

Use Nginx or Traefik as reverse proxy:

```yaml
services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - backend
```

## 🗑️ Cleanup

### Remove Everything

```bash
# Stop and remove containers
make down

# Remove volumes
make clean

# Remove all Docker data (CAUTION!)
docker system prune -a --volumes
```

### Selective Cleanup

```bash
# Remove stopped containers
docker container prune

# Remove unused images
docker image prune

# Remove unused volumes
docker volume prune

# Remove unused networks
docker network prune
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Production Deployment Guide](./PRODUCTION_DEPLOYMENT.md)

## 🆘 Support

For issues:
1. Check logs: `make logs`
2. Review troubleshooting section
3. Check GitHub Issues
4. Review documentation






