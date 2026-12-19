FROM node:24-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN --mount=type=secret,id=env,required=true,target=/app/.env npm run build
FROM node:24-slim AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY package*.json server.js ./
RUN npm ci --omit=dev
COPY --from=build /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
