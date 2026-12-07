ARG NODE_VERSION=26

FROM node:${NODE_VERSION} AS install-dependencies
WORKDIR /app
COPY --chown=node ./package.json .
COPY --chown=node ./package-lock.json .
RUN npm clean-install

FROM node:${NODE_VERSION} AS build
WORKDIR /app
COPY --chown=node . .
COPY --chown=node --from="install-dependencies" /app/package.json .
COPY --chown=node --from="install-dependencies" /app/package-lock.json .
COPY --chown=node --from="install-dependencies" /app/node_modules ./node_modules
RUN npm run build

FROM node:${NODE_VERSION}-alpine AS runtime
WORKDIR /app
COPY --chown=node --from="build" /app/dist/sku .

RUN apk add --no-cache tini
ENTRYPOINT ["/sbin/tini", "--"]

ARG PORT=8080

EXPOSE ${PORT}

HEALTHCHECK --interval=30s --timeout=3s --retries=3 --start-period=10s \
  CMD sh -c 'wget -q --spider "http://127.0.0.1:${PORT}/api/health" || exit 1'

ENV PORT=${PORT}
ENV NODE_ENV=production

USER node

CMD ["node", "server/server.mjs"]
