export const createPaymentIntent = async (req,res)=>{
  const { amount, provider='mock' } = req.body;
  if(provider === 'stripe'){
    return res.status(501).json({ error:'Stripe integration placeholder' });
  }
  if(provider === 'razorpay'){
    return res.status(501).json({ error:'Razorpay integration placeholder' });
  }
  return res.json({ provider: 'mock', paymentRef: 'mock_'+Date.now(), status: 'authorized' });
};
