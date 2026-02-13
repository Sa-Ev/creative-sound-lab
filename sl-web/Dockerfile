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

###################################################
# # Build stage
# FROM node:22-alpine AS builder
# WORKDIR /app

# # Copy root package files
# COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# COPY sl-web/package.json ./sl-web/

# # Install pnpm and dependencies
# RUN npm install -g pnpm@9.8.0 && pnpm install --frozen-lockfile

# # Copy source code
# COPY sl-web ./sl-web

# # Build
# WORKDIR /app/sl-web
# RUN pnpm build

# # Production stage
# FROM nginx:1.24.0-alpine
# COPY --from=builder /app/sl-web/dist /usr/share/nginx/html

# # Copy nginx config for SPA
# RUN echo 'server { \
#     listen 80; \
#     root /usr/share/nginx/html; \
#     index index.html; \
#     location / { \
#         try_files $uri $uri/ /index.html; \
#     } \
# }' > /etc/nginx/conf.d/default.conf

# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]
# ############################################

# #1 Stage 1: build
# FROM node:22.5.1-alpine AS build
# WORKDIR /app
# RUN apk add --no-cache bash
# COPY sl-web/package.json .
# COPY sl-web/pnpm-lock.yaml .
# RUN npm i -g pnpm@8.15.2
# RUN pnpm install --frozen-lockfile
# COPY sl-web .
# RUN chmod +x deploy/addSolToBuild.sh
# RUN pnpm run build

# # Stage 2: production
# FROM node:22.5.1-alpine AS production
# WORKDIR /app

# COPY --from=build /app/build ./build
# COPY --from=build /app/package.json ./
# COPY --from=build /app/pnpm-lock.yaml ./

# EXPOSE 5173
# CMD ["npx", "serve", "-s", "build", "-l", "5174"]

