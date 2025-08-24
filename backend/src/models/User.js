import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String },
  provider: { type: String, default: 'local' },
  providerId: { type: String },
  role: { type: String, default: 'user' }
}, { timestamps: true });
export default mongoose.model('User', UserSchema);
