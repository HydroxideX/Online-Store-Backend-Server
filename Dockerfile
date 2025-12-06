# Use official Node LTS
FROM node:20-alpine


WORKDIR /usr/src/app


# Install dependencies first (use package.json caching)
COPY package*.json ./
RUN npm install --production



# Copy source
COPY . ./


# Expose port
EXPOSE 3000


# Run the app
CMD ["node", "src/index.js"]
