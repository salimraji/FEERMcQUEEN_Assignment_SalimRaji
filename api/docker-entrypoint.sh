#!/usr/bin/env bash
set -euo pipefail

cd ./api

chmod +x ./wait-for-services.sh

./wait-for-services.sh "$DB_HOST" "$DB_PORT" "MySQL"
./wait-for-services.sh "redis" "6379" "Redis"

echo "Running migrations..."
node ../node_modules/knex/bin/cli.js --knexfile ./src/knexfile.js migrate:latest

echo "Starting API..."
node ./src/server.js
