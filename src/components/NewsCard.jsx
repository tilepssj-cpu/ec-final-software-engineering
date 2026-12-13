import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'

// Карточка новости в списке. Данные приходят через props.
// featured — крупная карточка для самой свежей новости
function NewsCard({ id, title, date, category, summary, featured = false }) {
  return (
    <article className={featured ? 'news-card news-card--featured' : 'news-card'}>
      <p className="news-card__meta">
        <span className="tag">{category}</span>
        <time dateTime={date}>{formatDate(date)}</time>
      </p>
      <h2 className="news-card__title">
        <Link to={`/news/${id}`}>{title}</Link>
      </h2>
      <p className="news-card__summary">{summary}</p>
      {featured && (
        <Link to={`/news/${id}`} className="btn btn--sun news-card__more">Читать новость</Link>
      )}
    </article>
  )
}

export default NewsCard
