// Строки для анимированного терминала на главной.
// type: 'cmd' — команда (печатается по буквам), 'out' — ответ программы.
export const terminalLines = [
  { type: 'cmd', text: 'git clone college/software-engineering' },
  { type: 'out', text: 'Клонирую 3 курса обучения... готово' },
  { type: 'cmd', text: 'npm run year1' },
  { type: 'out', text: '✓ Математика, физика, английский, компьютерная грамотность' },
  { type: 'cmd', text: 'npm run year2' },
  { type: 'out', text: '✓ Java, React, сети, операционные системы' },
  { type: 'cmd', text: 'npm run year3' },
  { type: 'out', text: '✓ Мобильные приложения, структуры данных, практика' },
  { type: 'cmd', text: 'echo $CAREER' },
  { type: 'out', text: 'Junior Developer 🚀' },
]
