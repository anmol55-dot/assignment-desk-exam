require('dotenv').config({ quiet: true });
const express = require('express');
const cors = require('cors');
const { setupDatabase } = require('./db');
const authRoutes = require('./routes/authRoutes');
const submissionRoutes = require('./routes/submissionRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const port = process.env.PORT || 5001;

app.use((req, res, next) => {
  res.on('finish', () => console.log(req.method, req.originalUrl.split('?')[0], res.statusCode));
  next();
});
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/submissions', submissionRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

async function start() {
  if (!process.env.JWT_SECRET) throw new Error('Set JWT_SECRET');
  await setupDatabase();
  app.listen(port, process.env.RENDER ? '0.0.0.0' : '127.0.0.1', () => console.log('API listening on port ' + port));
}

start().catch(error => {
  console.error('Startup failed:', error.message);
  process.exit(1);
});
