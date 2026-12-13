import { Link } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

// Год считаем один раз при загрузке модуля
const year = new Date().getFullYear()

function Footer() {
  // Делим меню на две колонки: первые 5 пунктов и остальные
  const firstColumn = navLinks.slice(0, 5)
  const secondColumn = navLinks.slice(5)

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__motto">
          <p>Построй своё будущее сам</p>
          <Link to="/contacts" className="btn btn--sun">Поступить</Link>
        </div>
        <div className="footer__grid">
          <div className="footer__about">
            <p className="footer__title">Программная инженерия</p>
            <p className="footer__text">
              Направление Инженерного колледжа. Учим проектировать, писать и запускать программы,
              которыми пользуются люди.
            </p>
          </div>
          <div>
            <h4>Направление</h4>
            <ul className="footer__list">
              {firstColumn.map((link) => (
                <li key={link.path}><Link to={link.path}>{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Студентам</h4>
            <ul className="footer__list">
              {secondColumn.map((link) => (
                <li key={link.path}><Link to={link.path}>{link.label}</Link></li>
              ))}
              <li><Link to="/quiz">Тест: подходит ли тебе IT?</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Инженерный колледж</span>
          {/* TODO: заменить на реальные данные (имена авторов проекта) */}
          <span>Разработано студентами: Имя Фамилия</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
