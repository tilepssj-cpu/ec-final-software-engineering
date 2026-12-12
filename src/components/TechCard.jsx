// Карточка технологии. Все данные приходят через props.
function TechCard({ name, short, group, year, text }) {
  return (
    <article className="tech-card">
      <div className="tech-card__badge" aria-hidden="true">{short}</div>
      <div>
        <h3>{name}</h3>
        <p className="tech-card__meta">{group}, {year} курс</p>
        <p>{text}</p>
      </div>
    </article>
  )
}

export default TechCard
