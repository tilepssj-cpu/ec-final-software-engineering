import { useParams, Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

// Динамическая страница: id берётся из адреса /news/:id
function NewsDetail() {
  const { id } = useParams()

  return (
    <section className="container page">
      <PageTitle title={`Новость №${id}`} />
      <p className="placeholder">Здесь будет текст новости.</p>
      <Link to="/news">← Все новости</Link>
    </section>
  )
}

export default NewsDetail
