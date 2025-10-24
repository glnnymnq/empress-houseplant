import React from 'react'

export function Link({ to, children, className }) {
  // simple client-side navigation substitute for the small project
  const handle = (e) => {
    e.preventDefault()
    window.history.pushState({}, '', to)
    const navEvent = new PopStateEvent('popstate')
    window.dispatchEvent(navEvent)
  }
  return <a href={to} onClick={handle} className={className}>{children}</a>
}
export default Link
