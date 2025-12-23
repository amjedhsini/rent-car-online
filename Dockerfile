# Use Node 18 as the base image for both
ARG NODE_VERSION=18

# --- Backend Stage ---
FROM node:${NODE_VERSION}-alpine as backend

WORKDIR /app/backend

# Copy package files first to leverage cache
COPY backend/package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the backend code
COPY backend/ ./

# Expose backend port
EXPOSE 8000

# Start the backend
CMD ["npm", "run", "dev"]


# --- Frontend Stage ---
FROM node:${NODE_VERSION}-alpine as frontend

WORKDIR /app/frontend

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm install

# Copy frontend source code
COPY frontend/ ./

# Expose frontend port (Vite default)
EXPOSE 5173

# Start the frontend
# Host 0.0.0.0 is needed for Docker networking
CMD ["npm", "run", "dev", "--", "--host"]
