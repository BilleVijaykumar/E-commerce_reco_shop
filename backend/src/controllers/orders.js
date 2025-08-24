import Order from '../models/Order.js';
import Product from '../models/Product.js';
export const createOrder = async (req,res)=>{
  const { items, provider='mock' } = req.body;
  if(!Array.isArray(items) || !items.length) return res.status(400).json({ error:'No items' });
  const products = await Product.find({ _id: { $in: items.map(i=>i.productId) } });
  const orderItems = items.map(i => {
    const p = products.find(pp => String(pp._id) === String(i.productId));
    return { productId: p._id, name: p.name, price: p.price, qty: i.qty };
  });
  const amount = orderItems.reduce((s,i)=> s + i.price*i.qty, 0);
  const order = await Order.create({ userId: req.user.id, items: orderItems, amount, status: 'created', paymentProvider: provider });
  res.status(201).json(order);
};
export const listOrders = async (req,res)=>{
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};
