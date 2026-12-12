import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="container not-found">
      <h1>404</h1>
      <p>Такой страницы нет. Возможно, ссылка устарела.</p>
      <Link to="/" className="btn">На главную</Link>
    </section>
  )
}

export default NotFound
