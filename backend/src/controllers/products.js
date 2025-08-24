import Product from '../models/Product.js';
import { redis } from '../utils/redis.js';
export const list = async (req,res)=>{
  const { q, category, minPrice, maxPrice, page=1, limit=20 } = req.query;
  const key = `products:${q||''}:${category||''}:${minPrice||''}:${maxPrice||''}:${page}:${limit}`;
  const cached = await redis.get(key);
  if(cached) return res.json(JSON.parse(cached));
  const filter = {};
  if(q){ filter.$or = [{ name: { $regex: new RegExp(q,'i') } }, { categories: { $regex: new RegExp(q,'i') } }] }
  if(category){ filter.categories = { $regex: new RegExp(category,'i') } }
  if(minPrice) filter.price = { ...(filter.price||{}), $gte: Number(minPrice) };
  if(maxPrice) filter.price = { ...(filter.price||{}), $lte: Number(maxPrice) };
  const skip = (Number(page)-1)*Number(limit);
  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter)
  ]);
  const payload = { items, total, page: Number(page), pages: Math.ceil(total/Number(limit)) };
  await redis.setex(key, 60, JSON.stringify(payload));
  res.json(payload);
};
export const create = async (req,res)=>{
  const { name, price, categories, description, stock } = req.body;
  if(!name || typeof price !== 'number') return res.status(400).json({ error:'Invalid payload' });
  const product = await Product.create({ name, price, categories: categories||[], description, stock: stock||0 });
  await redis.flushall();
  res.status(201).json(product);
};
