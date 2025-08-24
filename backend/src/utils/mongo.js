import mongoose from 'mongoose';
export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_reco_shop';
  await mongoose.connect(uri, {});
  console.log('Mongo connected');
};
