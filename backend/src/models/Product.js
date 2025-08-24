import mongoose from 'mongoose';
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, index: 'text' },
  description: { type: String },
  price: { type: Number, required: true, min: 0 },
  categories: [{ type: String, index: true }],
  stock: { type: Number, default: 0 },
  images: [{ type: String }],
  attributes: { type: mongoose.Schema.Types.Mixed }
}, { timestamps: true });
ProductSchema.index({ name: 'text', categories: 1 });
export default mongoose.model('Product', ProductSchema);
