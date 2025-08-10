# 1. Build stage
# Separate copy makes caching more efficient
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# 2. Final stage
FROM node:20-alpine AS final
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=build /app/dist ./dist
COPY .env ./
ENV DATABASE_HOST database
EXPOSE 3000
CMD ["node", "dist/index.js"]