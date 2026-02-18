# Build stage
FROM node:22-alpine AS builder
WORKDIR /app

# Copy root package files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY sl-web/package.json ./sl-web/

# Install pnpm and dependencies
RUN npm install -g pnpm@9.8.0 && pnpm install

# Copy source code
COPY sl-web ./sl-web

# Build with ALL required environment variables
WORKDIR /app/sl-web
ARG ENV_TYPE=prod
ARG API_BASE_PATH=https://tlsglabel.com/api
ARG VITE_API_URL=https://tlsglabel.com
ARG VITE_API_BASE_PATH=https://tlsglabel.com/api
ARG VITE_WEBSOCKET_URL=wss://tlsglabel.com/ws

ENV ENV_TYPE=$ENV_TYPE
ENV API_BASE_PATH=$API_BASE_PATH
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_API_BASE_PATH=$VITE_API_BASE_PATH
ENV VITE_WEBSOCKET_URL=$VITE_WEBSOCKET_URL

# Build
RUN pnpm build

# Production stage
FROM nginx:1.24.0-alpine
COPY --from=builder /app/sl-web/build /usr/share/nginx/html

# Copy nginx config for SPA
RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
