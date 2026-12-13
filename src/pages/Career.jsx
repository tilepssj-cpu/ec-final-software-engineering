import PageTitle from '../components/PageTitle'
import { careers } from '../data/careers'

function Career() {
  return (
    <section className="container page">
      <PageTitle
        title="Карьера"
        subtitle="Кем работают выпускники и какие предметы к этому готовят."
      />
      <div className="careers">
        {careers.map((career) => (
          <article key={career.id} className="career">
            <h2 className="career__title">{career.title}</h2>
            <p>{career.text}</p>
            <ul className="career__subjects" aria-label="Готовят предметы">
              {career.subjects.map((subject) => (
                <li key={subject} className="tag">{subject}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Career
