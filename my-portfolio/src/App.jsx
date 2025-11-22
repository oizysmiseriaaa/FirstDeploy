import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SiteNavbar from './components/SiteNavbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'

function App() {
  return (
    <div className="site-root">
      <SiteNavbar />

      <main className="site-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="site-footer">© {new Date().getFullYear()} SARJ</footer>
    </div>
  )
}

export default App
