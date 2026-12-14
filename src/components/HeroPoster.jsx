import { Link } from 'react-router-dom'

// Первый экран в духе спортивных брендов: фото на весь экран,
// огромный узкий заголовок прямо на снимке, две кнопки-«таблетки».
// photo — картинка (импорт из src/assets), без неё остаётся чёрный постер со шрифтом.
function HeroPoster({ photo, alt }) {
  return (
    <section className={photo ? 'poster' : 'poster poster--type'}>
      {photo && <img className="poster__photo" src={photo} alt={alt} />}
      <div className="poster__shade" aria-hidden="true" />
      <div className="container poster__content">
        <p className="poster__kicker">Инженерный колледж, направление «Программная инженерия»</p>
        <h1 className="poster__title">
          <span>Построй</span> <span>своё будущее</span> <span>сам</span>
        </h1>
        <p className="poster__lead">
          Три года, чтобы научиться создавать сайты, приложения и сервисы, которыми пользуются люди.
        </p>
        <div className="poster__actions">
          <Link to="/contacts" className="pill pill--light">Поступить</Link>
          <Link to="/quiz" className="pill pill--outline">Пройти тест</Link>
        </div>
      </div>
    </section>
  )
}

export default HeroPoster
