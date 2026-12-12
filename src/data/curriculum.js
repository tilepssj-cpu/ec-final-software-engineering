// Учебный план направления по курсам.
// Названия предметов взяты из списка курсов в Moodle колледжа (OCS).
// en — название курса в Moodle, чтобы было легко сверить.
// TODO: заменить на реальные данные — распределение предметов по курсам
// составлено по категориям Moodle, его нужно сверить с руководителем направления.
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
    goal: 'Писать настоящие программы: Java, веб на React, структуры данных, сети.',
    result: 'Сайты и приложения в портфолио на GitHub',
    subjects: [
      { name: 'Программирование на Java', en: 'Programming Java', group: 'IT' },
      { name: 'Веб-программирование: фронтенд на React', en: 'Web Programming 1: Front-end Development with React', group: 'IT' },
      { name: 'Структуры данных', en: 'Data Structures', group: 'IT' },
      { name: 'Операционные системы', en: 'Operating Systems', group: 'IT' },
      { name: 'Компьютерные сети', en: 'Computer Networks', group: 'IT' },
      { name: 'Компьютерная графика и мультимедиа', en: 'Computer Graphics and Multimedia', group: 'IT' },
      { name: 'AI-инструменты для разработчика', en: 'AI Tools SE', group: 'IT' },
      { name: 'Профессиональная математика 1', en: 'Professional Mathematics 1', group: 'Точные науки' },
      { name: 'Английский: чтение и письмо', en: 'General English Reading and Writing', group: 'Языки' },
      { name: 'Русский язык', en: 'Russian Language', group: 'Языки' },
      { name: 'Кыргызский язык и литература', en: 'Kyrgyz Language and Literature', group: 'Языки' },
    ],
  },
  {
    year: 3,
    title: 'Профессия',
    goal: 'Проектировать системы целиком, делать мобильные приложения и пройти практику.',
    result: 'Опыт работы в компании и дипломный проект',
    subjects: [
      { name: 'Программная инженерия 2', en: 'Software Engineering 2', group: 'IT' },
      { name: 'Разработка мобильных приложений', en: 'Mobile App Development', group: 'IT' },
      { name: 'Архитектура компьютеров и вычислительных систем', en: 'Computer and Computing Systems Architecture', group: 'IT' },
      { name: 'Информационная безопасность', en: 'Information Security', group: 'IT' },
      { name: 'Производственная практика', en: 'Industrial Practice SE', group: 'Практика' },
      { name: 'IELTS: чтение и письмо', en: 'IELTS Reading and Writing', group: 'Языки' },
      { name: 'IELTS: аудирование и говорение', en: 'IELTS Listening and Speaking', group: 'Языки' },
    ],
  },
]
