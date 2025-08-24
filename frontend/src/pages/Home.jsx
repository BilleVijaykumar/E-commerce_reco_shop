import React, { useEffect, useState } from 'react'
import { client, authHeader } from '../lib/api'
export default function Home(){
  const [q,setQ] = useState(''); const [category,setCategory] = useState('')
  const [data,setData] = useState({ items:[], total:0, page:1, pages:1 })
  const [page,setPage] = useState(1); const [limit] = useState(12)
  const [reco,setReco] = useState([]); const [err,setErr] = useState('')
  async function load(){
    try{
      const res = await client.get('/products', { params: { q, category, page, limit } })
      setData(res.data)
    }catch(e){ setErr('Failed to load products') }
  }
  async function loadReco(){
    try{
      const res = await client.get('/reco/me', { headers: authHeader() })
      setReco(res.data)
    }catch{ /* ignore */ }
  }
  useEffect(()=>{ load() }, [q, category, page])
  useEffect(()=>{ loadReco() }, [])
  return (
    <div>
      <div className='toolbar'>
        <input placeholder='Search…' value={q} onChange={e=>{ setPage(1); setQ(e.target.value) }} />
        <select value={category} onChange={e=>{ setPage(1); setCategory(e.target.value) }}>
          <option value=''>All</option>
          <option>Electronics</option><option>Books</option><option>Home</option>
          <option>Fashion</option><option>Sports</option><option>Beauty</option><option>Toys</option>
        </select>
      </div>
      {err && <div className='error'>{err}</div>}
      <section className='grid'>
        {data.items.map(p=> (
          <div className='card' key={p._id}>
            <b>{p.name}</b>
            <span>₹ {p.price}</span>
            <div style={{display:'flex', gap:'.4rem', flexWrap:'wrap'}}>
              {p.categories?.map((c,i)=>(<span key={i} style={{opacity:.8,fontSize:'.85rem'}}>{c}</span>))}
            </div>
            <AddToCartButton id={p._id}/>
          </div>
        ))}
      </section>
      <div className='toolbar' style={{justifyContent:'center', marginTop:'1rem'}}>
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
        <span>Page {page} / {data.pages}</span>
        <button disabled={page>=data.pages} onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
      {reco.length>0 && (<>
        <h3>Recommended for you</h3>
        <section className='grid'>
          {reco.map(p=> (
            <div className='card' key={p._id}>
              <b>{p.name}</b>
              <span>₹ {p.price}</span>
            </div>
          ))}
        </section>
      </>)}
    </div>
  )
}
function AddToCartButton({ id }){
  const add = async () => {
    const t = localStorage.getItem('token')
    if(!t){ alert('Login to add to cart'); return }
    try{
      await client.post('/cart/add', { productId: id, qty: 1 }, { headers: authHeader() })
      alert('Added to cart')
    }catch{ alert('Failed to add') }
  }
  return <button onClick={add}>Add to Cart</button>
}
