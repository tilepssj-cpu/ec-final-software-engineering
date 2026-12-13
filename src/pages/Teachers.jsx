import PageTitle from '../components/PageTitle'
import TeacherCard from '../components/TeacherCard'
import { teachers } from '../data/teachers'

function Teachers() {
  return (
    <section className="container page">
      <PageTitle
        title="Преподаватели"
        subtitle="Практики и преподаватели, которые ведут профильные предметы направления."
      />
      <div className="teachers">
        {teachers.map((teacher) => (
          <TeacherCard key={teacher.id} {...teacher} />
        ))}
      </div>
    </section>
  )
}

export default Teachers
