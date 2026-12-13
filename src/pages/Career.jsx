import PageTitle from '../components/PageTitle'
import { careers } from '../data/careers'
import { internshipSteps, partners } from '../data/internship'
import { usePageTitle } from '../hooks/usePageTitle'

function Career() {
  usePageTitle('Карьера')
  return (
    <>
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

      <section className="section section--lilac">
        <div className="container">
          <h2 className="section__title">Производственная практика</h2>
          <p className="section__lead">На третьем курсе студенты несколько дней в неделю работают в компаниях.</p>
          <ol className="steps">
            {internshipSteps.map((step) => (
              <li key={step.id} className="step">
                <span className="step__num">{step.id}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <h3 className="partners__title">Компании-партнёры</h3>
          <ul className="partners">
            {partners.map((partner) => (
              <li key={partner}>{partner}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default Career
