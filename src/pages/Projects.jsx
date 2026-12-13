import { useState } from 'react'
import PageTitle from '../components/PageTitle'
import FilterBar from '../components/FilterBar'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'

const ALL = 'Все'

function Projects() {
  usePageTitle('Проекты студентов')
  // useState: выбранная категория проектов
  const [category, setCategory] = useState(ALL)

  const categories = [ALL, ...new Set(projects.map((project) => project.category))]
  const visible = category === ALL ? projects : projects.filter((project) => project.category === category)

  return (
    <section className="container page">
      <PageTitle title="Проекты студентов" subtitle="Работы, которые студенты делают на занятиях и для себя." />
      <FilterBar options={categories} active={category} onChange={setCategory} />
      <p className="projects-count" aria-live="polite">Показано проектов: {visible.length}</p>
      <div className="projects-grid">
        {visible.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
