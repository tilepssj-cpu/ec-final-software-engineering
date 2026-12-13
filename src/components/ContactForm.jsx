import { useState, useEffect } from 'react'
import { validateContact } from '../utils/validateContact'

const emptyForm = { name: '', email: '', phone: '', topic: 'Поступление', message: '' }
const topics = ['Поступление', 'Учёба', 'Практика', 'Другое']
const DRAFT_KEY = 'contact-form-draft'

// Читаем черновик из localStorage. try/catch — на случай, если хранилище недоступно
function loadDraft() {
  try {
    const saved = localStorage.getItem(DRAFT_KEY)
    return saved ? { ...emptyForm, ...JSON.parse(saved) } : emptyForm
  } catch {
    return emptyForm
  }
}

// Форма вопроса с проверкой полей
function ContactForm() {
  // useState: значения полей, ошибки и отправлена ли форма
  // Начальное значение берём из черновика, чтобы текст не терялся при переходе по страницам
  const [values, setValues] = useState(loadDraft)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  // useEffect: сохраняем черновик каждый раз, когда меняются поля
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values))
    } catch {
      // хранилище недоступно — просто не сохраняем
    }
  }, [values])

  // Одна функция для всех полей: имя поля берём из атрибута name
  const handleChange = (event) => {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    // Когда человек исправляет поле, убираем его ошибку
    if (errors[name]) setErrors({ ...errors, [name]: undefined })
  }

  const handleSubmit = (event) => {
    event.preventDefault() // не перезагружать страницу
    const newErrors = validateContact(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSent(true)
      setValues(emptyForm)
    }
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <h3>Вопрос отправлен</h3>
        <p>Мы ответим на указанный email в течение двух рабочих дней.</p>
        <button className="btn btn--ultra" onClick={() => setSent(false)}>Задать ещё вопрос</button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="Имя" name="name" value={values.name} error={errors.name} onChange={handleChange} autoComplete="name" />
      <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={handleChange} autoComplete="email" />
      <Field label="Телефон (необязательно)" name="phone" type="tel" value={values.phone} error={errors.phone} onChange={handleChange} placeholder="+996 555 123 456" autoComplete="tel" />

      <label className="form__field">
        <span className="form__label">Тема</span>
        <select name="topic" value={values.topic} onChange={handleChange} className="form__input">
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>

      <label className="form__field">
        <span className="form__label">Вопрос</span>
        <textarea
          name="message"
          rows="5"
          value={values.message}
          onChange={handleChange}
          className={errors.message ? 'form__input form__input--error' : 'form__input'}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="form__error">{errors.message}</span>}
      </label>

      <button type="submit" className="btn btn--sun">Отправить вопрос</button>
    </form>
  )
}

// Одно поле ввода с подписью и текстом ошибки
function Field({ label, name, type = 'text', value, error, onChange, ...rest }) {
  return (
    <label className="form__field">
      <span className="form__label">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={error ? 'form__input form__input--error' : 'form__input'}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && <span className="form__error">{error}</span>}
    </label>
  )
}

export default ContactForm
