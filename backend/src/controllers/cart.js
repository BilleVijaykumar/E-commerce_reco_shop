import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
export const getCart = async (req,res)=>{
  const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
  res.json(cart || { userId: req.user.id, items: [] });
};
export const addToCart = async (req,res)=>{
  const { productId, qty=1 } = req.body;
  const product = await Product.findById(productId);
  if(!product) return res.status(404).json({ error:'Product not found' });
  let cart = await Cart.findOne({ userId: req.user.id });
  if(!cart) cart = await Cart.create({ userId: req.user.id, items: [] });
  const idx = cart.items.findIndex(i => String(i.productId) === String(productId));
  if(idx >= 0){ cart.items[idx].qty += Number(qty) } else { cart.items.push({ productId, qty }) }
  await cart.save();
  res.json(cart);
};
export const removeFromCart = async (req,res)=>{
  const { productId } = req.body;
  const cart = await Cart.findOne({ userId: req.user.id });
  if(!cart) return res.json({ userId: req.user.id, items: [] });
  cart.items = cart.items.filter(i => String(i.productId) !== String(productId));
  await cart.save();
  res.json(cart);
};
