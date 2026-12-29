FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY frontend/package.json frontend/
COPY backend/package.json backend/
RUN npm --prefix frontend install --no-audit --no-fund && npm --prefix backend install --omit=dev --no-audit --no-fund
COPY frontend frontend
RUN npm --prefix frontend run build
COPY backend backend

FROM mongo:7.0-jammy
COPY --from=build /usr/local/bin/node /usr/local/bin/node
COPY --from=build /app/backend /app/backend
COPY --from=build /app/frontend/dist /app/frontend/dist
WORKDIR /app
USER mongodb
EXPOSE 10000
ENTRYPOINT ["node","backend/server.js"]
ENV DEMO_MONGO=1 PORT=10000
