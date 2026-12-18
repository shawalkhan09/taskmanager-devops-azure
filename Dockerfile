FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY public ./public

ARG APP_VERSION=1.0.0
ENV PORT=3000 \
    APP_ENV=production \
    APP_VERSION=$APP_VERSION

EXPOSE 3000
USER node

HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 CMD wget -qO- http://127.0.0.1:3000/health || exit 1

CMD ["node", "src/server.js"]
