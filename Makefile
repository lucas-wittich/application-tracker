# ----------------------------
# Configuration
# ----------------------------
COMPOSE ?= docker compose
PROJECT ?= jobtracker

# Default target
.DEFAULT_GOAL := help

# ----------------------------
# Core lifecycle
# ----------------------------

.PHONY: up
up: ## Build and start all services
	$(COMPOSE) up --build

.PHONY: down
down: ## Stop and remove containers
	$(COMPOSE) down

.PHONY: restart
restart: ## Restart all services
	$(COMPOSE) down
	$(COMPOSE) up --build

.PHONY: ps
ps: ## Show running containers
	$(COMPOSE) ps

.PHONY: logs
logs: ## Follow logs for all services
	$(COMPOSE) logs -f

.PHONY: logs-backend
logs-backend: ## Follow backend logs only
	$(COMPOSE) logs -f backend

# ----------------------------
# Database helpers
# ----------------------------

.PHONY: db-shell
db-shell: ## Open psql shell inside db container
	$(COMPOSE) exec db psql -U $$POSTGRES_USER -d $$POSTGRES_DB

.PHONY: db-reset
db-reset: ## ⚠️  Destroy and recreate database volume
	$(COMPOSE) down -v
	$(COMPOSE) up -d db

# ----------------------------
# Backend helpers
# ----------------------------

.PHONY: backend-shell
backend-shell: ## Open shell inside backend container
	$(COMPOSE) exec backend /bin/sh

.PHONY: backend-reload
backend-reload: ## Restart backend container only
	$(COMPOSE) restart backend

# ----------------------------
# Quality / CI hooks
# ----------------------------

.PHONY: test
test: ## Run backend tests
	$(COMPOSE) exec backend pytest

.PHONY: lint
lint: ## Run backend linters
	$(COMPOSE) exec backend ruff check .

# ----------------------------
# Cleanup
# ----------------------------

.PHONY: clean
clean: ## Remove containers, volumes, and build cache
	$(COMPOSE) down -v --remove-orphans

# ----------------------------
# Help
# ----------------------------

.PHONY: help
help: ## Show this help
	@awk 'BEGIN {FS = ":.*##"} /^[a-zA-Z_-]+:.*##/ {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)



# ----------------------------
# Alembic migrations
# ----------------------------

.PHONY: migrate
migrate: ## Apply DB migrations to latest (alembic upgrade head)
	$(COMPOSE) exec backend alembic upgrade head

.PHONY: revision
revision: ## Create a new migration (usage: make revision m="message")
	$(COMPOSE) exec backend alembic revision --autogenerate -m "$(m)"

.PHONY: downgrade
downgrade: ## Roll back one migration (alembic downgrade -1)
	$(COMPOSE) exec backend alembic downgrade -1

.PHONY: db-current
db-current: ## Show current DB revision
	$(COMPOSE) exec backend alembic current

