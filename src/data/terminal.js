// Строки для анимированного терминала на главной.
// type: 'cmd' — команда (печатается по буквам), 'out' — ответ программы.
export const terminalLines = [
  { type: 'cmd', text: 'git clone college/software-engineering' },
  { type: 'out', text: 'Клонирую 3 курса обучения... готово' },
  { type: 'cmd', text: 'npm run year1' },
  { type: 'out', text: '✓ Python, алгоритмы, HTML и CSS, Git' },
  { type: 'cmd', text: 'npm run year2' },
  { type: 'out', text: '✓ JavaScript, React, базы данных, ООП' },
  { type: 'cmd', text: 'npm run year3' },
  { type: 'out', text: '✓ Бэкенд, мобильные приложения, практика' },
  { type: 'cmd', text: 'echo $CAREER' },
  { type: 'out', text: 'Junior Developer 🚀' },
]
