import { useState } from 'react'

// Интерактивная дорожная карта: кликаешь на курс — видишь, что изучают в этом году.
function Roadmap({ years }) {
  // useState: номер выбранного курса
  const [activeYear, setActiveYear] = useState(1)
  const current = years.find((item) => item.year === activeYear)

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
          {current.subjects.map((subject) => (
            <li key={subject}>{subject}</li>
          ))}
        </ul>
        <p className="roadmap__result">
          <span>Итог года</span>
          {current.result}
        </p>
      </div>
    </div>
  )
}

export default Roadmap
