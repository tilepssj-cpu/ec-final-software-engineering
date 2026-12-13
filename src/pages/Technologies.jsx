import { useState } from 'react'
import PageTitle from '../components/PageTitle'
import TechCard from '../components/TechCard'
import FilterBar from '../components/FilterBar'
import { technologies } from '../data/technologies'
import { usePageTitle } from '../hooks/usePageTitle'

const ALL = 'Все'

function Technologies() {
  usePageTitle('Технологии')
  // useState: выбранная группа технологий
  const [group, setGroup] = useState(ALL)

  // Список групп собираем из данных, чтобы не писать его вручную
  const groups = [ALL, ...new Set(technologies.map((tech) => tech.group))]

  const visible = group === ALL ? technologies : technologies.filter((tech) => tech.group === group)

  return (
    <section className="container page">
      <PageTitle
        title="Технологии"
        subtitle="Языки и инструменты, с которыми вы будете работать. У каждого — для чего он нужен и на каком курсе его изучают."
      />
      <FilterBar options={groups} active={group} onChange={setGroup} />
      <div className="tech-grid">
        {visible.map((tech) => (
          <TechCard key={tech.id} {...tech} />
        ))}
      </div>
    </section>
  )
}

export default Technologies
