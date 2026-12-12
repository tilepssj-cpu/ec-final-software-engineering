// Учебный план направления по курсам.
// Предметы и курсы взяты из расписания колледжа на 2026–2027 учебный год
// (Academic Calendar в Moodle, первое полугодие, группа SE) и списка курсов Moodle.
// en — название предмета в расписании, чтобы было легко сверить.
// TODO: добавить предметы второго полугодия, когда выйдет расписание.
export const curriculum = [
  {
    year: 1,
    title: 'Подготовительный год',
    goal: 'Подтянуть базу: математика, физика, английский и компьютерная грамотность.',
    result: 'Крепкая база для специальных предметов',
    subjects: [
      { name: 'Математика и геометрия', en: 'Mathematics/Geometry', group: 'Точные науки' },
      { name: 'Физика 1', en: 'Physics 1', group: 'Точные науки' },
      { name: 'Химия 1', en: 'Chemistry 1', group: 'Точные науки' },
      { name: 'Астрономия', en: 'Astronomy', group: 'Точные науки' },
      { name: 'Основы компьютерной грамотности', en: 'Fundamentals of Computer Literacy', group: 'IT' },
      { name: 'Английский: чтение и письмо 1', en: 'Reading and Writing 1', group: 'Языки' },
      { name: 'Английский: аудирование и говорение 1', en: 'Listening and Speaking 1', group: 'Языки' },
      { name: 'Кыргызский язык', en: 'Kyrgyz Language', group: 'Языки' },
      { name: 'Кыргызская литература', en: 'Kyrgyz Literature', group: 'Языки' },
      { name: 'Русский язык', en: 'Russian Language 1', group: 'Языки' },
      { name: 'История Кыргызстана', en: 'History of Kyrgyzstan', group: 'Общие' },
      { name: 'Всемирная история', en: 'World History', group: 'Общие' },
      { name: 'Человек и общество', en: 'Man and Society', group: 'Общие' },
      { name: 'География', en: 'Geography', group: 'Общие' },
      { name: 'Физическая культура', en: 'Physical Education', group: 'Общие' },
      { name: 'Начальная военная подготовка', en: 'Basic Military Training', group: 'Общие' },
    ],
  },
  {
    year: 2,
    title: 'Программирование',
    goal: 'Писать настоящие программы: Java, сайты на React, сети и операционные системы.',
    result: 'Первые сайты и приложения в портфолио на GitHub',
    subjects: [
      { name: 'Программирование на Java', en: 'Programming (Java)', group: 'IT' },
      { name: 'Веб-программирование: фронтенд на React', en: 'Web Programming 1', group: 'IT' },
      { name: 'Операционные системы', en: 'Operating Systems', group: 'IT' },
      { name: 'Компьютерные сети', en: 'Computer Networks', group: 'IT' },
      { name: 'AI-инструменты для разработчика', en: 'AI Tools', group: 'IT' },
      { name: 'Профессиональная математика', en: 'Professional Mathematics', group: 'Точные науки' },
      { name: 'Английский язык', en: 'English Language', group: 'Языки' },
      { name: 'Русский язык', en: 'Russian Language', group: 'Языки' },
      { name: 'Кыргызский язык', en: 'Kyrgyz Language 2', group: 'Языки' },
      { name: 'Физическая культура', en: 'Physical Education 2', group: 'Общие' },
    ],
  },
  {
    year: 3,
    title: 'Профессия',
    goal: 'Разрабатывать большие проекты, мобильные приложения и пройти практику в компании.',
    result: 'Опыт работы в компании и дипломный проект',
    subjects: [
      { name: 'Разработка программного обеспечения 2', en: 'Software Development 2', group: 'IT' },
      { name: 'Разработка мобильных приложений', en: 'Mobile App', group: 'IT' },
      { name: 'Структуры данных', en: 'Data Structures', group: 'IT' },
      { name: 'Компьютерная графика и мультимедиа', en: 'Computer Graphics and Multimedia', group: 'IT' },
      { name: 'Технические средства информатизации', en: 'Technical Means of Informatisation', group: 'IT' },
      { name: 'Информационная безопасность', en: 'Information Security', group: 'IT' },
      { name: 'Производственная практика', en: 'Industrial Internship', group: 'Практика' },
    ],
  },
]
