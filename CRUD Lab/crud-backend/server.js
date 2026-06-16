// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing in .env file');
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB Connected Successfully');
};

const startServer = async () => {
  try {
    await connectDB();

    const userRoutes = require('./routes/userRoutes');
    app.use('/api/users', userRoutes);

    app.get('/', (req, res) => {
      res.send('CRUD Lab Backend is Running 🚀');
    });

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ MongoDB Connection Failed:', err.message);
    console.error('👉 Fix: check your MongoDB connection string, Atlas credentials, and IP whitelist.');
    process.exit(1);
  }
};

startServer();