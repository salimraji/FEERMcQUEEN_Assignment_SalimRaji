# Store REST API + CMS Backend — Dockerized

This repository contains:

- **API service** (`/api`): REST API for a store + CMS (pages + blog), with JWT auth and role-based authorization.
- **Gateway service** (`/gateway`): a lightweight edge service in front of the API (rate limiting, CORS, request IDs/logging), used as the main entrypoint in local dev.

The stack is **Node.js + Express + MySQL** (with **Knex** migrations/seeds). The project runs with **Docker Compose**.

## Quick start (Docker)

### Run everything

From the repo root:

```bash
docker compose up --build
```

Services:

- Gateway: `http://localhost:3000`
- API (direct): `http://localhost:4000`
- MySQL: `localhost:3306` (inside compose network: `mysql:3306`)
- Redis: `localhost:6379` (inside compose network: `redis:6379`)

Health checks:

- `GET http://localhost:3000/health` (gateway)
- `GET http://localhost:4000/health` (api)

### Database migrations (automatic)

When the **API container starts**, it automatically runs `knex migrate:latest` via `api/docker-entrypoint.sh`.

### Seed data (manual)

Seed data is included under `api/src/seeds`.

To seed the database after the containers are up:

```bash
docker compose exec api sh -lc "npm run seed -w api"
```

> If you ever want to reset your DB locally: `docker compose down -v` then `docker compose up --build` then run the seed command again.

## Environment variables

### Local (Docker Compose)

In `docker-compose.yml`, container environment variables are defined inline for simplicity.

If you prefer a `.env` file:

1. Copy the example:

   ```bash
   cp .env.example .env
   ```

2. Update `docker-compose.yml` to use `env_file: .env` (optional).



## Postman

Postman files live in `/postman`:

- `postman/collection.json`
- `postman/environment.json`

### Import

1. Open Postman
2. **Import** → select `postman/collection.json`
3. **Import** → select `postman/environment.json`
4. Select the environment **“Local - Gateway”**

### Environment variables

The provided environment uses:

- `base_url_gateway` (defaults to `http://localhost:3000`)
- `admin_email`, `admin_password`
- `customer_email`, `customer_password`
- `admin_token`, `customer_token` (auto-populated by login requests)



### Happy-path flow (already included)

The collection includes a simple flow:

1. Admin login (saves `admin_token`)
2. Admin creates category/product
3. Customer login (saves `customer_token`)
4. Customer adds item to cart → checkout → pay
5. Public reads page/post

## CI (GitHub Actions)

This repo includes an example GitHub Actions workflow that:

1. Lints the workspaces
2. Builds Docker images

## Docker deploy plan for AWS

### What we deploy on AWS

**Containers
- `gateway` (public entrypoint)
- `api` (private service)

**Managed AWS services**
- **RDS MySQL** (managed MySQL database)
- **ElastiCache Redis** (managed Redis)

### 1) Create an AWS container registry (ECR)

1. In AWS Console → search **ECR**
2. Create 2 repositories:
   - `store-gateway`
   - `store-api`

Then build & push Docker images to ECR 

---

### 2) Create the database (RDS MySQL)

1. AWS Console → search **RDS**
2. Create a MySQL database
3. Save these values (you’ll need them later):
   - DB endpoint/host
   - DB name
   - username
   - password


---

### 3)Create Redis (ElastiCache)


1. AWS Console → search **ElastiCache**
2. Create a Redis cluster
3. Save:
   - Redis host
   - Redis port



---

### 4) Store environment variables securely (Secrets Manager / SSM)

Instead of putting secrets in a `.env` file on the server, store them in AWS:

- `JWT_SECRET`
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
- `REDIS_HOST`, `REDIS_PORT` (if used)

---

### 5) Run the containers on ECS (Fargate)

1. AWS Console → search **ECS**
2. Create a cluster (choose **Fargate**)

Create **two Task Definitions**:

#### Task A: API task
- Image: `store-api` from ECR
- Container port: `4000`
- Env vars: from Secrets Manager (DB + JWT + Redis if used)

#### Task B: Gateway task
- Image: `store-gateway` from ECR
- Container port: `3000`
- Env vars:
  - `API_BASE_URL` pointing to the API service (internal)

---

### 6) Create ECS services

Create 2 ECS services:

#### Service 1: Gateway (public)
- Runs the gateway task
- Attach a **Load Balancer (ALB)** so it gets a public URL
- Route traffic to port `3000`

#### Service 2: API (private)
- Runs the API task
- **No public load balancer**
- Only allow traffic from the gateway service (security groups)

---

