import React from 'react'
import PRODUCTS from '../data/products'
import { addItem } from '../features/cart/CartSlice'
import { useDispatch, useSelector } from 'react-redux'

export default function Products() {
  const dispatch = useDispatch()
  const cartItems = useSelector(s => s.cart.items)
  const inCartIds = cartItems.map(i => i.id)

  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)))

  return (
    <section className="products-page">
      <h2>Our Royal Plants 👑</h2>
      <div className="categories">
        {categories.map(c => <span key={c} className="chip">{c}</span>)}
      </div>
      <div className="products-grid">
        {PRODUCTS.map(p => (
          <article key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="price">₱{p.price}</p>
            <button
              disabled={inCartIds.includes(p.id)}
              onClick={() => dispatch(addItem({
                id: p.id,
                name: p.name,
                price: p.price,
                image: p.image
              }))}
            >
              {inCartIds.includes(p.id) ? 'Added' : 'Add to Cart'}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}