FROM node:24-alpine
WORKDIR /app
COPY package*.json ./

RUN --mount=type=cache,target=/root/.npm npm install --omit=dev --fetch-retries=5 --fetch-retry-mintimeout=20000

COPY . .
EXPOSE 5000
CMD ["node", "server.js"]