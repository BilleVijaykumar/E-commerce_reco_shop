import Order from '../models/Order.js';
import Product from '../models/Product.js';
export const recommendationsForUser = async (userId, limit=10) => {
  const pipeline = [
    { $match: { userId } },
    { $unwind: '$items' },
    { $lookup: { from: 'products', localField: 'items.productId', foreignField: '_id', as: 'p' } },
    { $unwind: '$p' },
    { $unwind: '$p.categories' },
    { $group: { _id: '$p.categories', cnt: { $sum: 1 } } },
    { $sort: { cnt: -1 } },
    { $limit: 5 }
  ];
  const topCats = await Order.aggregate(pipeline);
  const cats = topCats.map(c => c._id);
  if(!cats.length){
    return Product.find().sort({ createdAt: -1 }).limit(limit);
  }
  return Product.find({ categories: { $in: cats } }).limit(limit);
};
