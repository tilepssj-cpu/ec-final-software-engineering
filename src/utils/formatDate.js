// Превращает '2026-12-20' в '20 декабря 2026'
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  // Создаём дату по частям, чтобы не было сдвига из-за часового пояса
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}
