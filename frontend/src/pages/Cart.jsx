import React, { useEffect, useState } from 'react'
import { client, authHeader } from '../lib/api'
export default function Cart(){
  const [cart,setCart] = useState({ items: [] })
  const [err,setErr] = useState('')
  const load = async () => {
    try{
      const res = await client.get('/cart', { headers: authHeader() })
      setCart(res.data || { items: [] })
    }catch(e){ setErr('Login to view cart') }
  }
  useEffect(()=>{ load() }, [])
  const checkout = async () => {
    try{
      const items = cart.items.map(i => ({ productId: i.productId._id || i.productId, qty: i.qty }))
      const order = await client.post('/orders', { items }, { headers: authHeader() })
      const pay = await client.post('/payments/intent', { amount: order.data.amount, provider: 'mock' }, { headers: authHeader() })
      alert('Payment '+pay.data.status)
    }catch(e){ alert('Checkout failed') }
  }
  const remove = async (id) => {
    try{
      await client.post('/cart/remove', { productId: id }, { headers: authHeader() })
      load()
    }catch{}
  }
  const total = cart.items.reduce((s,i)=> s + (i.productId.price || 0)*i.qty, 0)
  return (
    <div>
      <h2>Your Cart</h2>
      {err && <div className='error'>{err}</div>}
      {cart.items.length === 0 ? <p>No items</p> : (
        <>
          {cart.items.map(i => (
            <div className='card' key={i.productId._id || i.productId}>
              <b>{i.productId.name}</b>
              <span>Qty: {i.qty}</span>
              <button onClick={()=>remove(i.productId._id || i.productId)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹ {total}</h3>
          <button onClick={checkout}>Checkout (Mock)</button>
        </>
      )}
    </div>
  )
}
