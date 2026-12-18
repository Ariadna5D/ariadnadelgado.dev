# 1) Build: install dependencies and generate the static site
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
# --ignore-scripts: skip "nuxt prepare" here, the project files aren't copied yet
RUN npm ci --ignore-scripts
COPY . .
RUN npx nuxt prepare && npm run generate

# 2) Serve: only the generated files, with nginx
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/.output/public /usr/share/nginx/html
EXPOSE 80
