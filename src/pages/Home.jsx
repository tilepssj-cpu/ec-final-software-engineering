import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import Terminal from '../components/Terminal'
import HeroScene from '../components/HeroScene'

// 3D-сцена тяжёлая (three.js), поэтому грузим её отдельным файлом, только на главной
const Hero3D = lazy(() => import('../components/hero3d/Hero3D'))

// Есть ли в браузере WebGL? Если нет — покажем плоскую SVG-сцену
function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}
const webgl = hasWebGL()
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
      {/* Первый экран: 3D-сцена и текст поверх неё */}
      <section className="hero3d">
        <div className="hero3d__stage">
          {webgl ? (
            <Suspense fallback={null}>
              <Hero3D />
            </Suspense>
          ) : (
            <HeroScene />
          )}
        </div>
        <div className="hero3d__shade" aria-hidden="true" />
        <div className="container hero3d__content">
          <p className="hero__kicker">Направление «Программная инженерия»</p>
          <h1>Построй своё будущее сам</h1>
          <p className="hero__lead">
            Инженеры не ждут готового — они проектируют и строят. Здесь вы научитесь создавать сайты,
            приложения и сервисы, которыми пользуются люди.
          </p>
          <div className="hero__actions">
            <Link to="/contacts" className="btn btn--sun">Поступить</Link>
            <Link to="/quiz" className="btn btn--ghost">Пройти тест</Link>
          </div>
        </div>
      </section>

      {/* Как проходит учёба: терминал */}
      <section className="section section--ink">
        <div className="container split">
          <div>
            <h2 className="section__title">Три курса — три шага к профессии</h2>
            <p className="section__lead">
              Первый год закладывает базу, второй учит программировать, третий готовит к работе в IT-компании.
            </p>
            <Link to="/curriculum" className="btn btn--sun">Учебный план</Link>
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
