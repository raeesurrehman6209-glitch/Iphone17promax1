import { motion } from 'framer-motion'
import { Apple, Menu } from 'lucide-react'

export default function Navbar() {
  return (
    <motion.header
      className="navbar"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="navbar-brand">
        <Apple size={24} />
        <span>iPhone 17 Pro Max</span>
      </div>
      <nav className="navbar-links">
        <a href="#hero">Home</a>
        <a href="#camera">Camera</a>
        <a href="#chip">A19</a>
        <a href="#gallery">Design</a>
        <a href="#specs">Specs</a>
      </nav>
      <div className="navbar-actions">
        <button className="ghost">Compare</button>
        <button className="primary">Pre-order</button>
        <button className="menu-icon" aria-label="Open menu">
          <Menu size={20} />
        </button>
      </div>
    </motion.header>
  )
}
