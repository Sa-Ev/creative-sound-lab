# Build stage
FROM node:22-alpine AS builder
WORKDIR /app

# Copy ALL package files first
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY sl-general/package.json ./sl-general/package.json

# Install pnpm globally
RUN npm install -g pnpm

#Install all dependencies at root level
RUN pnpm install

# Copy source code
COPY sl-general ./sl-general

# Generate Prisma client
RUN cd sl-general && pnpm prisma:generate

# Production stage
FROM node:22-alpine
WORKDIR /app

# Install pnpm and tsx globally
RUN npm install -g pnpm tsx

# Copy everything from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/sl-general ./sl-general
COPY --from=builder /app/package.json ./package.json

WORKDIR /app/sl-general

EXPOSE 3000

# Run with tsx (Typescript executor)
CMD ["tsx", "src/index.ts"]

###################################################
# # Build stage
# FROM node:22-alpine AS builder
# WORKDIR /app
# COPY package.json pnpm-lock.yaml ./
# RUN npm install -g pnpm && pnpm install
# COPY . .
# RUN pnpm build

# # Production stage
# FROM node:22-alpine
# WORKDIR /app
# COPY --from=builder /app/dist ./dist
# COPY --from=builder /app/node_modules ./node_modules
# COPY package.json .
# EXPOSE 3000
# CMD ["pnpm", "start"]
