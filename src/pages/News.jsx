import { useState } from 'react'
import PageTitle from '../components/PageTitle'
import FilterBar from '../components/FilterBar'
import NewsCard from '../components/NewsCard'
import { news } from '../data/news'
import { usePageTitle } from '../hooks/usePageTitle'

const ALL = 'Все'

function News() {
  usePageTitle('Новости')
  // useState: выбранная категория новостей
  const [category, setCategory] = useState(ALL)

  const categories = [ALL, ...new Set(news.map((item) => item.category))]

  // Сначала фильтруем, потом сортируем: свежие новости сверху
  const visible = news
    .filter((item) => category === ALL || item.category === category)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <section className="container page">
      <PageTitle title="Новости и события" subtitle="Что происходит на направлении: учёба, события и поступление." />
      <FilterBar options={categories} active={category} onChange={setCategory} />
      <div className="news-list">
        {visible.map((item, index) => (
          <NewsCard key={item.id} {...item} featured={index === 0} />
        ))}
      </div>
    </section>
  )
}

export default News
