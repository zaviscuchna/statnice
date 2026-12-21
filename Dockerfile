FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server.js ucty.js ./
COPY public ./public
RUN mkdir -p /data && chown node:node /data
ENV PORT=8791 NODE_ENV=production TRUST_PROXY=1 DATA_DIR=/data
VOLUME /data
EXPOSE 8791
USER node
CMD ["node", "--no-warnings", "server.js"]
