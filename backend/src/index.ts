import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import templateRoutes from './routes/templates.js';
import contentRoutes from './routes/contents.js';
import publicRoutes from './routes/public.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth/auth', authRoutes);
app.use('/api/auth/templates', templateRoutes);
app.use('/api/auth/contents', contentRoutes);
app.use('/api/auth/public', publicRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Personal Website Membership API' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
