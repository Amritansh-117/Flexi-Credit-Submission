import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      try {
        const url = new URL(origin);
        const isLocal =
          (url.hostname === 'localhost' || url.hostname === '127.0.0.1') &&
          /^[0-9]+$/.test(url.port || '');
        if (isLocal) return callback(null, true);
      } catch {}
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json());

// DB
connectDB();

// Routes
app.get('/', (req, res) => res.send('Expense Tracker API'));
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
