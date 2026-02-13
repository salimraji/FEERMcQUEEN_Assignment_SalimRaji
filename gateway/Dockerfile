FROM node:20-alpine
WORKDIR /app


COPY package.json package-lock.json ./
COPY api/package.json ./api/
COPY gateway/package.json ./gateway/
RUN npm ci --omit=dev


COPY gateway/src ./gateway/src

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "gateway/src/server.js"]
