// Карточка студенческого проекта
function ProjectCard({ title, category, year, tech, text, link }) {
  return (
    <article className="project-card">
      <div className="project-card__cover" aria-hidden="true">
        <span>{category}</span>
      </div>
      <div className="project-card__body">
        <p className="project-card__meta">{year} курс</p>
        <h2 className="project-card__title">{title}</h2>
        <p className="project-card__text">{text}</p>
        <ul className="project-card__tech">
          {tech.map((item) => (
            <li key={item} className="tag">{item}</li>
          ))}
        </ul>
        {link && (
          <a className="project-card__link" href={link} target="_blank" rel="noreferrer">
            Код на GitHub
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
