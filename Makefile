# Makefile for Medical Shop Docker Operations

.PHONY: help dev prod build up down logs clean seed restart

# Default target
help:
	@echo "Medical Shop - Docker Commands"
	@echo ""
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@echo "  dev       - Start in development mode"
	@echo "  prod      - Start in production mode"
	@echo "  build     - Build all images"
	@echo "  up        - Start all services"
	@echo "  down      - Stop all services"
	@echo "  logs      - View logs"
	@echo "  clean     - Remove volumes and clean up"
	@echo "  seed      - Seed the database"
	@echo "  restart   - Restart all services"
	@echo "  ps        - Show running containers"

# Development mode
dev:
	cd infra && docker-compose --profile dev up --build

# Production mode
prod:
	cd infra && docker-compose --profile prod up --build

# Build images
build:
	cd infra && docker-compose build

# Start services
up:
	cd infra && docker-compose up -d

# Stop services
down:
	cd infra && docker-compose down

# View logs
logs:
	cd infra && docker-compose logs -f

# Clean up (remove volumes)
clean:
	cd infra && docker-compose down -v
	docker system prune -f

# Seed database
seed:
	cd infra && docker-compose exec backend npm run seed

# Restart services
restart:
	cd infra && docker-compose restart

# Show running containers
ps:
	cd infra && docker-compose ps

# Backend specific commands
backend-logs:
	cd infra && docker-compose logs -f backend

frontend-logs:
	cd infra && docker-compose logs -f frontend

# Execute command in backend container
backend-exec:
	cd infra && docker-compose exec backend sh

# Execute command in frontend container
frontend-exec:
	cd infra && docker-compose exec frontend sh

# Rebuild specific service
rebuild-backend:
	cd infra && docker-compose up -d --build backend

rebuild-frontend:
	cd infra && docker-compose up -d --build frontend






