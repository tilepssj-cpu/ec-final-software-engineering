import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// При переходе на другую страницу прокручиваем окно наверх.
// Без этого React Router оставляет прокрутку как на прошлой странице.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null // компонент ничего не рисует
}

export default ScrollToTop
