import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Landing from './pages/Landing'
import Products from './pages/Products'
import CartPage from './pages/CartPage'

export default function App(){
  const [route, setRoute] = useState(window.location.pathname)

  useEffect(()=>{
    const onPop = ()=> setRoute(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return ()=> window.removeEventListener('popstate', onPop)
  },[])

  let Page = null
  if (route === '/') Page = <Landing/>
  else if (route === '/products') Page = <Products/>
  else if (route === '/cart') Page = <CartPage/>
  else Page = <Landing/>

  return (
    <div className="app-root">
      <Header/>
      <div className="container">
        {Page}
      </div>
      <footer className="site-footer">© {new Date().getFullYear()} Empress Houseplants</footer>
    </div>
  )
}
