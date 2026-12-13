import { useParams, Link } from 'react-router-dom'
import { news } from '../data/news'
import { formatDate } from '../utils/formatDate'
import { usePageTitle } from '../hooks/usePageTitle'
import PageTitle from '../components/PageTitle'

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
        <PageTitle
          title="Новость не найдена"
          subtitle="Возможно, её удалили или ссылка с ошибкой."
          parent={{ to: '/news', label: 'Новости' }}
        />
        <Link to="/news" className="btn btn--ultra">Все новости</Link>
      </section>
    )
  }

  return (
    <article className="container page">
      <PageTitle title={item.title} parent={{ to: '/news', label: 'Новости' }}>
        <p className="news-card__meta article__meta">
          <span className="tag">{item.category}</span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </p>
      </PageTitle>
      <div className="article">
        <p className="article__lead">{item.summary}</p>
        {item.text.map((paragraph, index) => (
          <p key={index} className="article__text">{paragraph}</p>
        ))}
        <Link to="/news" className="btn btn--ultra article__back">Все новости</Link>
      </div>
    </article>
  )
}

export default NewsDetail
