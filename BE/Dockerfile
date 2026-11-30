FROM node:22-alpine AS base

WORKDIR /app
COPY BE/package.json BE/package-lock.json* ./BE/
RUN cd BE && npm install

COPY BE/ ./BE/
COPY docs/product/team-seed-data.json ./docs/product/team-seed-data.json

RUN cd BE && npm run build

ENV NODE_ENV=production
ENV PORT=4000
EXPOSE 4000

CMD ["node", "BE/dist/server.js"]
