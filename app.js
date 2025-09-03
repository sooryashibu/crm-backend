import 'dotenv/config';
import express from 'express';
import { connectDB } from './config/db.js';

// Middleware
import { notFound, errorHandler } from './app/middleware/errors.js';

// Routes
import authRoutes from './app/routes/authRoutes.js';
import customerRoutes from './app/routes/customerRoutes.js';
import caseRoutes from './app/routes/caseRoutes.js';
import userRoutes from './app/routes/userRoutes.js';
import roleRoutes from './app/routes/roleRoutes.js';

const app = express();

// Global middleware
app.use(express.json());

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'crm-backend',
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Server start
const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => {
      console.log(`🚀 CRM Backend running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Startup error:', err.message);
    process.exit(1);
  }
};

start();
