import React, { useEffect, useState } from 'react'
import API from '../api'


export default function Cart(){
const [cart, setCart] = useState(null)


const fetchCart = async () => {
try {
const res = await API.get('/cart')
setCart(res.data)
} catch (err) {
setCart(null)
}
}


useEffect(()=>{ fetchCart() }, [])


const remove = async itemId => {
await API.post('/cart/remove', { itemId })
fetchCart()
}


const updateQty = async (itemId, qty) => {
await API.post('/cart/add', { itemId, quantity: qty })
fetchCart()
}


if (!cart) return <div className="container">Please login to view your cart</div>


return (
<div className="container">
<h2>Your Cart</h2>
{cart.items.length === 0 ? <p>Cart is empty</p> : (
<div>
{cart.items.map(ci => (
<div key={ci.itemId._id} style={{ borderBottom: '1px solid #ddd', padding: 8 }}>
<h4>{ci.itemId.name}</h4>
<p>Price: ₹{ci.itemId.price}</p>
<p>
Qty: <input type="number" value={ci.quantity} min={1} onChange={e=>updateQty(ci.itemId._id, Number(e.target.value))} />
</p>
<button onClick={()=>remove(ci.itemId._id)}>Remove</button>
</div>
))}
<h3>Total: ₹{cart.items.reduce((s,ci)=> s + ci.quantity * ci.itemId.price, 0)}</h3>
</div>
)}
</div>
)
}






