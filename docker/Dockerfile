FROM node:18

WORKDIR /app

# Copy package files
COPY backend/package*.json ./backend/

# Install dependencies
WORKDIR /app/backend

RUN npm install

# Back to app root
WORKDIR /app

# Copy backend and frontend
COPY backend ./backend
COPY frontend ./frontend

# CHECK frontend exists
RUN ls -la /app/frontend

# Start backend
WORKDIR /app/backend

EXPOSE 5000

CMD ["node", "server.js"]