import React from 'react'
import { Link } from '../components/RouterLinks'

export default function Landing(){
  return (
    <main className="landing">
      <div className="landing-content">
        <h2>Empress Houseplants</h2>
        <p className="lead">Empress Houseplants specializes in premium indoor plants and elegant plant care solutions for modern spaces. We curate refined selections that uplift interiors and improve air quality.</p>
        <Link to="/products" className="btn">Get Started</Link>
      </div>
    </main>
  )
}
