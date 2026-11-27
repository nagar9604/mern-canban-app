const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

// dotenv environment variables load karo
require('dotenv').config({ path: path.join(__dirname, '.env') });

// Database Connection
const connectDB = require('./config/db');
connectDB();

const app = express();

// HTTP Server banana Padega Socket.io attach karne ke liye
const server = http.createServer(app);

// Socket.io Setup with CORS
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Middlewares
app.use(express.json());
app.use(cors());

// Test Route
app.get('/', (req, res) => {
  res.send('Task Management API is running...');
});

// All API Routes Mount Karo
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/workspaces', require('./routes/workspaceRoutes'));
app.use('/api/boards', require('./routes/boardRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// Socket.io Logic Connect
require('./sockets/taskSockets')(io);

// App Listen -> `app.listen` ki jagah `server.listen` use karenge taaki Sockets chalein
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});