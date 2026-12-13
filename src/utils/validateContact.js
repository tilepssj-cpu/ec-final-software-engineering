// Проверка полей формы вопроса.
// Возвращает объект с ошибками: { name: 'текст ошибки', ... }. Пустой объект — ошибок нет.
export function validateContact(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Введите имя'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Имя слишком короткое'
  }

  // Простая проверка email: что-то@что-то.что-то
  if (!values.email.trim()) {
    errors.email = 'Введите email'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Email должен быть в формате name@mail.com'
  }

  // Телефон необязателен, но если введён — проверяем формат Кыргызстана: +996 и 9 цифр
  const phoneDigits = values.phone.replace(/[\s()-]/g, '')
  if (phoneDigits && !/^\+996\d{9}$/.test(phoneDigits)) {
    errors.phone = 'Телефон в формате +996 555 123 456'
  }

  if (!values.message.trim()) {
    errors.message = 'Напишите вопрос'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Вопрос должен быть не короче 10 символов'
  }

  return errors
}
