# Multi-stage Dockerfile for static HTML/CSS/JS site
# Stage 1: Use a minimal base image to copy files
FROM alpine:latest AS builder
WORKDIR /site
COPY . .

# Stage 2: Use Nginx for serving static files
FROM nginx:alpine AS final
COPY --from=builder /site /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
