import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

function Header() {
  // useState №1: открыто ли мобильное меню («бургер»)
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  // useEffect: пока меню открыто, клавиша Escape закрывает его
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    // Убираем обработчик, когда меню закрылось
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <span className="header__mark">SE</span>
          <span className="header__name">Программная<br />инженерия</span>
        </Link>

        <nav className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className="header__link"
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contacts" className="pill pill--dark header__cta">Поступить</Link>

        <button
          className="header__burger"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}

export default Header
