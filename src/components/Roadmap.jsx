import { useState } from 'react'

// Интерактивная дорожная карта: кликаешь на курс — видишь, что изучают в этом году.
// years — массив курсов из src/data/curriculum.js
// limit — сколько предметов показать (на главной показываем только главные)
function Roadmap({ years, limit }) {
  // useState: номер выбранного курса
  const [activeYear, setActiveYear] = useState(1)
  const current = years.find((item) => item.year === activeYear)

  // Сначала профильные IT-предметы, потом остальные
  const sorted = [...current.subjects].sort((a, b) => (b.group === 'IT') - (a.group === 'IT'))
  const shown = limit ? sorted.slice(0, limit) : sorted

  return (
    <div className="roadmap">
      <div className="roadmap__tabs" role="tablist">
        {years.map((item) => (
          <button
            key={item.year}
            role="tab"
            aria-selected={item.year === activeYear}
            className={item.year === activeYear ? 'roadmap__tab roadmap__tab--active' : 'roadmap__tab'}
            onClick={() => setActiveYear(item.year)}
          >
            <span className="roadmap__num">{item.year}</span>
            <span>
              <strong>{item.year} курс</strong>
              <small>{item.title}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="roadmap__panel" role="tabpanel">
        <p className="roadmap__goal">{current.goal}</p>
        <ul className="roadmap__subjects">
          {shown.map((subject) => (
            <li key={subject.en}>{subject.name}</li>
          ))}
        </ul>
        {limit && current.subjects.length > limit && (
          <p className="roadmap__more">Ещё {current.subjects.length - limit} — в полном учебном плане</p>
        )}
        <p className="roadmap__result">
          <span>Итог года</span>
          {current.result}
        </p>
      </div>
    </div>
  )
}

export default Roadmap
