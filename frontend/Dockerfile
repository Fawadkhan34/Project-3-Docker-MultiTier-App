# Build Stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci --ignore-scripts

COPY public ./public
COPY src ./src

RUN npm run build

# Serve Stage
FROM nginxinc/nginx-unprivileged:alpine

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
 CMD wget --spider http://localhost:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
