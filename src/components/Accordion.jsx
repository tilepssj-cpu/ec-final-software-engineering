import { useState } from 'react'

// FAQ-аккордеон: вопрос открывается по клику.
// items — массив { id, question, answer }.
function Accordion({ items }) {
  // useState: id открытого вопроса (null — все закрыты)
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => setOpenId(openId === id ? null : id)

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className={isOpen ? 'accordion__item accordion__item--open' : 'accordion__item'}>
            <button
              className="accordion__question"
              aria-expanded={isOpen}
              aria-controls={`faq-${item.id}`}
              onClick={() => toggle(item.id)}
            >
              {item.question}
              <span className="accordion__icon" aria-hidden="true">+</span>
            </button>
            {isOpen && (
              <p id={`faq-${item.id}`} className="accordion__answer">{item.answer}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Accordion
