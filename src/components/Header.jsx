import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

function Header() {
  // useState №1: открыто ли мобильное меню («бургер»)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo" onClick={() => setMenuOpen(false)}>
          &lt;SE/&gt; <span>Программная инженерия</span>
        </Link>

        <button
          className="header__burger"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className="header__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
