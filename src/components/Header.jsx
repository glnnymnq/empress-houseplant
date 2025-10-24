import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from './RouterLinks'

export default function Header() {
  const totalCount = useSelector(state => state.cart.items.reduce((s,i)=>s+i.qty,0))
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <h1>Empress Houseplants</h1>
          <p className="small">Cultivate beauty with Empress.</p>
        </div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-link">Cart 🛒<span className="cart-count">{totalCount}</span></Link>
        </nav>
      </div>
    </header>
  )
}
