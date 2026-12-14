import { Link } from 'react-router-dom'

// Первый экран в духе сайтов спортивных брендов.
// С фото: большой снимок на всю ширину, под ним — огромный узкий заголовок
// по центру и кнопки-«таблетки» (текст не закрывает лица на фото).
// Без фото: чёрный постер только со шрифтом.
function HeroPoster({ photo, alt }) {
  const title = (
    <>
      <span>Построй</span> <span>своё будущее</span> <span>сам</span>
    </>
  )
  const lead = 'Три года, чтобы научиться создавать сайты, приложения и сервисы, которыми пользуются люди.'

  if (photo) {
    return (
      <section className="poster-photo">
        <div className="poster-photo__media">
          <img src={photo} alt={alt} />
        </div>
        <div className="container poster-photo__text">
          <p className="poster-photo__kicker">Инженерный колледж, направление «Программная инженерия»</p>
          <h1 className="poster-photo__title">{title}</h1>
          <p className="poster-photo__lead">{lead}</p>
          <div className="poster__actions poster-photo__actions">
            <Link to="/contacts" className="pill pill--dark">Поступить</Link>
            <Link to="/quiz" className="pill pill--outline-dark">Пройти тест</Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="poster poster--type">
      <div className="poster__shade" aria-hidden="true" />
      <div className="container poster__content">
        <p className="poster__kicker">Инженерный колледж, направление «Программная инженерия»</p>
        <h1 className="poster__title">{title}</h1>
        <p className="poster__lead">{lead}</p>
        <div className="poster__actions">
          <Link to="/contacts" className="pill pill--light">Поступить</Link>
          <Link to="/quiz" className="pill pill--outline">Пройти тест</Link>
        </div>
      </div>
    </section>
  )
}

export default HeroPoster
