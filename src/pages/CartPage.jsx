import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem, updateQuantity } from '../features/cart/CartSlice'
import { Link } from '../components/RouterLinks'

export default function CartPage(){
  const items = useSelector(s=>s.cart.items)
  const dispatch = useDispatch()
  const totalQty = items.reduce((s,i)=>s+i.qty,0)
  const totalCost = items.reduce((s,i)=>s+i.qty*i.price,0)
  return (
    <section className="cart-page">
      <h2>Your Cart</h2>
      {items.length===0 ? <p>Your cart is empty.</p> : (
        <>
          <ul className="cart-list">
            {items.map(item=>(
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name}/>
                <div className="meta">
                  <h4>{item.name}</h4>
                  <p>Unit: ₱{item.price}</p>
                  <div className="qty-controls">
                    <button onClick={()=>dispatch(updateQuantity({id:item.id, qty: item.qty - 1}))}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={()=>dispatch(updateQuantity({id:item.id, qty: item.qty + 1}))}>+</button>
                  </div>
                </div>
                <div className="subtotal">₱{item.price * item.qty}</div>
                <button className="delete" onClick={()=>dispatch(removeItem(item.id))}>Delete</button>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <div>Total items: {totalQty}</div>
            <div>Total cost: ₱{totalCost}</div>
            <button onClick={()=>alert('Checkout Coming Soon')}>Checkout</button>
            <Link to="/products" className="btn">Continue Shopping</Link>
          </div>
        </>
      )}
    </section>
  )
}
