FROM node:18-alpine
WORKDIR /app

# Install only production deps; copy package manifests first for caching
COPY package*.json ./
RUN npm install --production

# Copy remaining files
COPY . .

EXPOSE 3000
CMD ["node", "app.js"]