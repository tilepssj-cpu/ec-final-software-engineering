import { useEffect } from 'react'

const SITE_NAME = 'Программная инженерия — Инженерный колледж'

// Свой хук: меняет заголовок вкладки браузера для каждой страницы
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  }, [title])
}
