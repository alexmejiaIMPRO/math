FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json ./
RUN npm install

COPY docs ./docs
RUN npm run docs:build

FROM docker.io/library/nginx:1.27-alpine AS runner

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/docs/.vitepress/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
