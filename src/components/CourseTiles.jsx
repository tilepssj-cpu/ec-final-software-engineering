import { Link } from 'react-router-dom'

// Три больших плитки «курс за курсом», как витрина категорий у спортивных брендов.
// Данные — из учебного плана, фото — по желанию (photos[год])
function CourseTiles({ years, photos = {} }) {
  return (
    <div className="tiles">
      {years.map((y) => {
        const photo = photos[y.year]
        return (
          <Link key={y.year} to="/curriculum" className={photo ? 'tile' : `tile tile--${y.year}`}>
            {photo && <img className="tile__photo" src={photo} alt="" />}
            <span className="tile__year" aria-hidden="true">{y.year}</span>
            <span className="tile__body">
              <span className="tile__label">{y.year} курс</span>
              <span className="tile__title">{y.title}</span>
              <span className="tile__more">Смотреть план</span>
            </span>
          </Link>
        )
      })}
    </div>
  )
}

export default CourseTiles
