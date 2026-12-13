import PageTitle from '../components/PageTitle'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section className="container page">
      <PageTitle title="Проекты студентов" subtitle="Работы, которые студенты делают на занятиях и для себя." />
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
