import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Mongoose connected');
  } catch (err) {
    console.log('Connection failed: ', err.message);
    process.exit(1);
  }
};

export default connectDB;
