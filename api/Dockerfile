FROM node:20-alpine
WORKDIR /app

RUN apk add --no-cache bash busybox-extras


COPY package.json package-lock.json ./
COPY api/package.json ./api/
COPY gateway/package.json ./gateway/
RUN npm ci --omit=dev


COPY api/src ./api/src
COPY api/docker-entrypoint.sh ./api/docker-entrypoint.sh
COPY api/wait-for-services.sh ./api/wait-for-services.sh

RUN chmod +x ./api/docker-entrypoint.sh

ENV NODE_ENV=production
EXPOSE 4000

ENTRYPOINT ["./api/docker-entrypoint.sh"]
