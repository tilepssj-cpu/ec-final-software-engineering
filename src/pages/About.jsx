import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import Accordion from '../components/Accordion'
import { skills } from '../data/skills'
import { faq } from '../data/faq'
import { usePageTitle } from '../hooks/usePageTitle'

function About() {
  usePageTitle('О направлении')
  return (
    <>
      <section className="container page">
        <PageTitle
          title="О направлении"
          subtitle="Программная инженерия — это про то, как придумать, написать, проверить и запустить программу, которой удобно пользоваться."
        />

        <div className="about-facts">
          {/* TODO: заменить на реальные данные (срок обучения, форма, язык) */}
          <div><span>Срок обучения</span><strong>уточняется</strong></div>
          <div><span>Форма обучения</span><strong>очная</strong></div>
          <div><span>Курсы</span><strong>3 года программы</strong></div>
          <div><span>После выпуска</span><strong>Junior-разработчик</strong></div>
        </div>

        <h2 className="section__title about__h2">Что умеет выпускник</h2>
        <ol className="skills">
          {skills.map((skill) => (
            <li key={skill.id} className="skill">
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
            </li>
          ))}
        </ol>
        <p className="about__more">
          Подробно по предметам — на странице <Link to="/curriculum">«Учебный план»</Link>.
        </p>
      </section>

      <section className="section section--lilac">
        <div className="container faq-layout">
          <h2 className="section__title">Частые вопросы</h2>
          <Accordion items={faq} />
        </div>
      </section>
    </>
  )
}

export default About
