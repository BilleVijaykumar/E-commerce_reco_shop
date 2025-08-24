import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from '../src/utils/mongo.js';
import Product from '../src/models/Product.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
async function run(){
  await connectDB();
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.json'),'utf-8'));
  await Product.deleteMany({});
  await Product.insertMany(data);
  console.log('Seeded', data.length, 'products');
  process.exit(0);
}
run().catch(e=>{ console.error(e); process.exit(1); });
