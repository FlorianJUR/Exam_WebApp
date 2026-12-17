#!/bin/sh
set -e
cd "$(dirname "$0")/.."

# Charge POSTGRES_USER, POSTGRES_PASSWORD et POSTGRES_DB depuis le .env de la VM
set -a; . ./.env; set +a

# Retrouve tout seul le réseau Docker de la base
DB_CONTAINER=$(docker compose -f docker-compose.prod.yml ps -q db)
NETWORK=$(docker inspect -f '{{range $k, $v := .NetworkSettings.Networks}}{{$k}}{{end}}' "$DB_CONTAINER")

# Conteneur Node temporaire : installe les dépendances puis lance le push
docker run --rm -it \
  --network "$NETWORK" \
  --user "$(id -u):$(id -g)" \
  -e HOME=/tmp \
  -e DATABASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}" \
  -v "$PWD":/app -w /app \
  node:24-alpine sh -c "npm ci && npx drizzle-kit push"