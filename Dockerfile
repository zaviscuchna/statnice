FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server.js ./
COPY public ./public
ENV PORT=8791 NODE_ENV=production TRUST_PROXY=1
EXPOSE 8791
USER node
CMD ["node", "server.js"]
