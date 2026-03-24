FROM node:25 AS development

WORKDIR /src

# Install development dependencies
RUN apt-get update && apt-get install -y \
  git \
  curl \
  && rm -rf /var/lib/apt/lists/*

# # Copy package files
# COPY package*.json ./

# # Install npm dependencies
# RUN npm ci

# Install TypeScript globally
RUN npm install -g typescript ts-node

# Keep container running for remote development
CMD ["sleep", "infinity"]
