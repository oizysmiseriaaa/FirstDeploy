import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function SiteNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-navbar" role="banner">
      <div className="nav-inner">
        {/* Logo and Brand */}
        <Link to="/" className="brand">
          <img
            src="/images/images/logo.png"
            alt="Shean Javier Logo"
            width={50}
            height={50}
            style={{ objectFit: 'contain' }}
          />
        </Link>
        <nav
          className={`nav-links ${open ? 'open' : ''}`}
          onClick={() => setOpen(false)}
          role="navigation"
          aria-label="Main navigation"
        >
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="nav-toggle"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </div>
    </header>
  )
}
