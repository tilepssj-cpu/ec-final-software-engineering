import { useParams, Link } from 'react-router-dom'
import { news } from '../data/news'
import { formatDate } from '../utils/formatDate'
import { usePageTitle } from '../hooks/usePageTitle'

// Динамическая страница: id берётся из адреса /news/:id
function NewsDetail() {
  const { id } = useParams()
  // id из адреса — это строка, а в данных число, поэтому переводим через Number
  const item = news.find((n) => n.id === Number(id))
  // Хук вызываем до любого return — так требуют правила хуков
  usePageTitle(item ? item.title : 'Новость не найдена')

  // Если такой новости нет — показываем понятное сообщение, а не пустую страницу
  if (!item) {
    return (
      <section className="container page">
        <h1>Новость не найдена</h1>
        <p className="placeholder">Возможно, её удалили или ссылка с ошибкой.</p>
        <Link to="/news" className="btn btn--ultra">Все новости</Link>
      </section>
    )
  }

  return (
    <article className="container page article">
      <Link to="/news" className="article__back">← Все новости</Link>
      <p className="news-card__meta">
        <span className="tag">{item.category}</span>
        <time dateTime={item.date}>{formatDate(item.date)}</time>
      </p>
      <h1 className="article__title">{item.title}</h1>
      <p className="article__lead">{item.summary}</p>
      {item.text.map((paragraph, index) => (
        <p key={index} className="article__text">{paragraph}</p>
      ))}
    </article>
  )
}

export default NewsDetail
