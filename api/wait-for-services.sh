#!/usr/bin/env bash
# wait-for-services.sh

set -euo pipefail

host="$1"
port="$2"
service_name="$3"

echo "Waiting for $service_name ($host:$port)..."

timeout=60
start_time=$(date +%s)

while ! nc -z "$host" "$port" >/dev/null 2>&1; do
  current_time=$(date +%s)
  elapsed=$((current_time - start_time))
  if [ "$elapsed" -ge "$timeout" ]; then
    echo "Error: $service_name ($host:$port) did not become available within $timeout seconds."
    exit 1
  fi
  echo "Still waiting for $service_name ($host:$port)... ($elapsed/${timeout}s)"
  sleep 1
done

echo "$service_name ($host:$port) is available!"
