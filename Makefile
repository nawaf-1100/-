# AI Content Generator - Makefile

.PHONY: help install dev build start stop clean test lint

# Default target
help:
	@echo "AI Content Generator - Available commands:"
	@echo ""
	@echo "Development:"
	@echo "  install     Install dependencies"
	@echo "  dev         Start development servers"
	@echo "  test        Run tests"
	@echo "  lint        Run linting"
	@echo ""
	@echo "Production:"
	@echo "  build       Build Docker images"
	@echo "  start       Start production services"
	@echo "  stop        Stop all services"
	@echo "  clean       Clean up containers and images"
	@echo ""
	@echo "Database:"
	@echo "  db-migrate  Run database migrations"
	@echo "  db-seed     Seed database with sample data"
	@echo ""

# Development commands
install:
	@echo "Installing backend dependencies..."
	cd backend && pip install -r requirements.txt
	@echo "Installing frontend dependencies..."
	npm install

dev:
	@echo "Starting development servers..."
	docker-compose up -d db redis
	@echo "Waiting for database to be ready..."
	sleep 5
	@echo "Starting backend..."
	cd backend && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
	@echo "Starting frontend..."
	npm run dev &
	@echo "Development servers started!"
	@echo "Backend: http://localhost:8000"
	@echo "Frontend: http://localhost:3000"
	@echo "API Docs: http://localhost:8000/docs"

test:
	@echo "Running backend tests..."
	cd backend && python -m pytest tests/ -v
	@echo "Running frontend tests..."
	npm run test

lint:
	@echo "Running backend linting..."
	cd backend && python -m flake8 app/
	cd backend && python -m black app/ --check
	@echo "Running frontend linting..."
	npm run lint

# Production commands
build:
	@echo "Building Docker images..."
	docker-compose build

start:
	@echo "Starting production services..."
	docker-compose --profile production up -d
	@echo "Services started!"
	@echo "Application: http://localhost"
	@echo "API: http://localhost/api"

stop:
	@echo "Stopping all services..."
	docker-compose down

clean:
	@echo "Cleaning up containers and images..."
	docker-compose down -v --rmi all
	docker system prune -f

# Database commands
db-migrate:
	@echo "Running database migrations..."
	cd backend && alembic upgrade head

db-seed:
	@echo "Seeding database with sample data..."
	cd backend && python -c "from app.db.seed import seed_database; seed_database()"

# Setup commands
setup:
	@echo "Setting up the project..."
	cp .env.example .env
	@echo "Please edit .env file with your configuration"
	@echo "Then run: make install && make dev"

# Backup and restore
backup:
	@echo "Creating database backup..."
	docker-compose exec db pg_dump -U postgres ai_content_generator > backup_$(shell date +%Y%m%d_%H%M%S).sql

restore:
	@echo "Restoring database from backup..."
	@echo "Usage: make restore BACKUP_FILE=backup_file.sql"
	docker-compose exec -T db psql -U postgres ai_content_generator < $(BACKUP_FILE)

# Logs
logs:
	@echo "Showing logs..."
	docker-compose logs -f

logs-backend:
	@echo "Showing backend logs..."
	docker-compose logs -f backend

logs-frontend:
	@echo "Showing frontend logs..."
	docker-compose logs -f frontend

# Health check
health:
	@echo "Checking service health..."
	@curl -f http://localhost/health || echo "Services not healthy"
	@curl -f http://localhost:8000/health || echo "Backend not healthy"