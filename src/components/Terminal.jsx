import { useState, useEffect } from 'react'

// Пользователь попросил систему уменьшить анимацию?
const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Мини-терминал с анимацией печати.
// Получает массив строк через props и показывает их по одной.
function Terminal({ lines }) {
  // Если анимация отключена — сразу показываем все строки
  const [lineIndex, setLineIndex] = useState(reduceMotion ? lines.length : 0) // какая строка сейчас печатается
  const [charIndex, setCharIndex] = useState(0) // сколько букв уже напечатано

  useEffect(() => {
    if (lineIndex >= lines.length) return // всё напечатано — останавливаемся

    const line = lines[lineIndex]
    // Ответ программы появляется сразу, команду печатаем по буквам
    const isTyping = line.type === 'cmd' && charIndex < line.text.length
    const delay = isTyping ? 45 : 500

    const timer = setTimeout(() => {
      if (isTyping) {
        setCharIndex(charIndex + 1)
      } else {
        setLineIndex(lineIndex + 1)
        setCharIndex(0)
      }
    }, delay)

    // Очистка таймера, если компонент исчезнет со страницы
    return () => clearTimeout(timer)
  }, [lineIndex, charIndex, lines])

  return (
    <div className="terminal" aria-label="Пример работы в терминале">
      <div className="terminal__bar">
        <span /><span /><span />
        <p>student@college: ~</p>
      </div>
      <div className="terminal__body">
        {lines.slice(0, lineIndex + 1).map((line, i) => {
          // Текущую команду показываем частично, прошлые — целиком
          const text = i === lineIndex && line.type === 'cmd' ? line.text.slice(0, charIndex) : line.text
          if (i === lineIndex && line.type === 'out') return null
          return (
            <p key={i} className={`terminal__line terminal__line--${line.type}`}>
              {line.type === 'cmd' && <span className="terminal__prompt">$ </span>}
              {text}
              {i === lineIndex && <span className="terminal__cursor" />}
            </p>
          )
        })}
        {lineIndex >= lines.length && (
          <p className="terminal__line terminal__line--cmd">
            <span className="terminal__prompt">$ </span><span className="terminal__cursor" />
          </p>
        )}
      </div>
    </div>
  )
}

export default Terminal
