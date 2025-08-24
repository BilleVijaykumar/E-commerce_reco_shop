import mongoose from 'mongoose';
const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    qty: Number
  }],
  amount: Number,
  currency: { type: String, default: 'INR' },
  status: { type: String, default: 'created' },
  paymentProvider: { type: String, enum: ['stripe','razorpay','mock'], default: 'mock' },
  paymentRef: { type: String }
}, { timestamps: true });
export default mongoose.model('Order', OrderSchema);
