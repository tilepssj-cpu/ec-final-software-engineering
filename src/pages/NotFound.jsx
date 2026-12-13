import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

function NotFound() {
  usePageTitle('Страница не найдена')
  return (
    <section className="not-found">
      <div className="container">
        <h1>404</h1>
        <p>Самолёт улетел не туда: такой страницы нет. Возможно, ссылка устарела.</p>
        <Link to="/" className="btn btn--sun">На главную</Link>
      </div>
      {/* Пунктирная петля — самолётик сбился с курса */}
      <svg className="not-found__loop" viewBox="0 0 600 300" aria-hidden="true">
        <path className="page-title__trail" d="M-20 260 C 120 250, 200 120, 300 140 C 420 165, 420 40, 330 50 C 250 60, 280 170, 400 160 S 560 90, 620 60" />
      </svg>
    </section>
  )
}

export default NotFound
