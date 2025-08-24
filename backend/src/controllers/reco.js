import { recommendationsForUser } from '../services/reco.js';
export const userReco = async (req,res)=>{
  const items = await recommendationsForUser(req.user.id, Number(req.query.limit||10));
  res.json(items);
};
