import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'

// Карточка новости в списке. Данные приходят через props.
function NewsCard({ id, title, date, category, summary }) {
  return (
    <article className="news-card">
      <p className="news-card__meta">
        <span className="tag">{category}</span>
        <time dateTime={date}>{formatDate(date)}</time>
      </p>
      <h2 className="news-card__title">
        <Link to={`/news/${id}`}>{title}</Link>
      </h2>
      <p className="news-card__summary">{summary}</p>
    </article>
  )
}

export default NewsCard
