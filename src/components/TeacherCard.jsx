// Карточка преподавателя. Пока нет фото, показываем инициалы.
function TeacherCard({ name, subject, about, photo }) {
  // Первые буквы имени и фамилии: «Имя Фамилия» → «ИФ»
  const initials = name.split(' ').map((word) => word[0]).join('')

  return (
    <article className="teacher-card">
      {photo ? (
        <img className="teacher-card__photo" src={photo} alt={name} />
      ) : (
        <div className="teacher-card__photo teacher-card__photo--empty" aria-hidden="true">{initials}</div>
      )}
      <h3>{name}</h3>
      <p className="teacher-card__subject">{subject}</p>
      <p className="teacher-card__about">{about}</p>
    </article>
  )
}

export default TeacherCard
