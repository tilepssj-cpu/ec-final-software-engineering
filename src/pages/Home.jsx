import { Link } from 'react-router-dom'
import Terminal from '../components/Terminal'
import Roadmap from '../components/Roadmap'
import { terminalLines } from '../data/terminal'
import { reasons } from '../data/reasons'
import { curriculum } from '../data/curriculum'
import { otherPrograms } from '../data/programs'
import { usePageTitle } from '../hooks/usePageTitle'

function Home() {
  usePageTitle()
  return (
    <>
      {/* Первый экран */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="hero__kicker">Направление Инженерного колледжа</p>
            <h1>Программная инженерия</h1>
            <p className="hero__lead">
              Научим создавать сайты, приложения и сервисы, которыми пользуются люди.
              От первой строчки кода до работы в IT-компании.
            </p>
            <div className="hero__actions">
              <Link to="/contacts" className="btn btn--sun">Поступить</Link>
              <Link to="/curriculum" className="btn btn--ghost">Учебный план</Link>
            </div>
          </div>
          <Terminal lines={terminalLines} />
        </div>
      </section>

      {/* Почему стоит учиться здесь */}
      <section className="section">
        <div className="container">
          <h2 className="section__title">Почему стоит учиться здесь</h2>
          <div className="reasons">
            {reasons.map((reason) => (
              <article key={reason.id} className="reason">
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Дорожная карта обучения */}
      <section className="section section--lilac">
        <div className="container">
          <h2 className="section__title">Что изучают на каждом курсе</h2>
          <p className="section__lead">Выберите курс, чтобы увидеть главные предметы. Полный список — в <Link to="/curriculum">учебном плане</Link>.</p>
          <Roadmap years={curriculum} limit={6} />
        </div>
      </section>

      {/* Другие направления колледжа */}
      <section className="section">
        <div className="container">
          <h2 className="section__title">Другие направления колледжа</h2>
          <p className="section__lead">Первый курс общий для всех направлений, специализация начинается со второго.</p>
          <div className="programs">
            {otherPrograms.map((program) => (
              <article key={program.id} className="program">
                <h3>{program.name}</h3>
                <p>{program.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Призыв к действию */}
      <section className="cta">
        <div className="container cta__inner">
          <h2>Остались вопросы о поступлении?</h2>
          <Link to="/contacts" className="btn btn--ultra">Задать вопрос</Link>
        </div>
      </section>
    </>
  )
}

export default Home
