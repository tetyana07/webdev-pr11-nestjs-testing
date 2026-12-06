# ---------- Етап 1: збірка (builder) ----------
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---------- Етап 2: мінімальний фінальний образ ----------
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

# Копіюємо тільки зібраний код
COPY --from=builder /app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/main"]
