import { Link } from 'react-router-dom'

// Год считаем один раз при загрузке модуля
const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {year} Инженерный колледж · Направление «Программная инженерия»</p>
        {/* TODO: заменить на реальные данные (имена авторов проекта) */}
        <p>Разработано студентами: Имя Фамилия</p>
        <Link to="/contacts">Связаться с нами</Link>
      </div>
    </footer>
  )
}

export default Footer
