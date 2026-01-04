import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import authRoute from './routes/userRoutes.js';
import cookieParser from 'cookie-parser';

const PORT = process.env.PORT || 3001;

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoute);

app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  await connectDB();
});
