FROM node:25 AS builder

WORKDIR /src

# Update packages and NPM
RUN apt update && apt install -y
RUN npm install -g npm@latest

# Copy source code
COPY package.json ./
COPY tsconfig.json ./
COPY src ./src

# Install NPM dependencies
RUN npm ci

# Build the application
CMD ["npm", "run", "build"]
