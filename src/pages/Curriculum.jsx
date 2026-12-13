import { useState } from 'react'
import PageTitle from '../components/PageTitle'
import FilterBar from '../components/FilterBar'
import { curriculum } from '../data/curriculum'
import { usePageTitle } from '../hooks/usePageTitle'

const ALL = 'Все'

function Curriculum() {
  usePageTitle('Учебный план')
  // useState: какую группу предметов показывать
  const [group, setGroup] = useState(ALL)

  // Все группы предметов из данных, без повторов
  const groups = [ALL, ...new Set(curriculum.flatMap((year) => year.subjects.map((s) => s.group)))]

  return (
    <section className="container page">
      <PageTitle
        title="Учебный план"
        subtitle="Все предметы по курсам. Первый год закладывает базу, второй учит программировать, третий готовит к работе."
      />
      <FilterBar options={groups} active={group} onChange={setGroup} />

      <div className="plan">
        {curriculum.map((year) => {
          const subjects = group === ALL ? year.subjects : year.subjects.filter((s) => s.group === group)
          return (
            <article key={year.year} className="plan__year">
              <header className="plan__head">
                <span className="plan__num">{year.year}</span>
                <div>
                  <h2>{year.year} курс: {year.title}</h2>
                  <p>{year.goal}</p>
                </div>
              </header>
              {subjects.length === 0 ? (
                <p className="plan__empty">В этом году нет предметов из группы «{group}».</p>
              ) : (
                <ul className="plan__list">
                  {subjects.map((subject) => (
                    <li key={subject.en} className="plan__item">
                      <span>{subject.name}</span>
                      <span className={subject.group === 'IT' ? 'tag tag--it' : 'tag'}>{subject.group}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          )
        })}
      </div>
      <p className="plan__note">По расписанию на первое полугодие 2026–2027 учебного года. Предметы второго полугодия добавим, когда выйдет расписание.</p>
    </section>
  )
}

export default Curriculum
