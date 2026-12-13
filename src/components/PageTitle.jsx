import { Link } from 'react-router-dom'

// Заголовок страницы: тёмная «чертёжная» полоса на всю ширину,
// хлебные крошки и самолётик из главной сцены, который пролетает по пунктиру.
// Текст приходит через props — один компонент для всех страниц.
// parent — промежуточная крошка, например «Новости» для страницы новости
function PageTitle({ title, subtitle, parent, children }) {
  return (
    <header className="page-title">
      <nav className="page-title__crumbs" aria-label="Вы здесь">
        <Link to="/">Главная</Link>
        <span aria-hidden="true">/</span>
        {parent && (
          <>
            <Link to={parent.to}>{parent.label}</Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span aria-current="page">{title}</span>
      </nav>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
      {children}
      <svg className="page-title__flight" viewBox="0 0 520 200" aria-hidden="true">
        <path className="page-title__trail" d="M10 180 C 140 170, 220 60, 360 70 S 500 40, 505 30" />
        <g className="page-title__plane">
          <path d="M0 -7 L22 0 L0 7 L5 0 Z" fill="#ffc53d" />
          <path d="M5 0 L-9 -2 L-9 2 Z" fill="#ff6b5b" />
        </g>
      </svg>
    </header>
  )
}

export default PageTitle
