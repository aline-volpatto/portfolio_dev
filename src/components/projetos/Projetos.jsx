import ProjectScreen from '../ProjectScreen/ProjectScreen'
import { projects } from '../../data/projects'
import styles from './Projetos.module.css'

function Projetos() {
  const liveCount = projects.filter((project) => project.status === 'Em produção').length
  const academicCount = projects.filter((project) => project.status === 'Projeto acadêmico').length

  return (
    <section id="projetos" className={styles.projetos} aria-labelledby="projects-title">
      <div className={`container ${styles.container}`}>
        <h2 id="projects-title" className={styles.titulo}>Projetos</h2>
        <p className={styles.count}>{String(liveCount).padStart(2, '0')} em produção · {String(academicCount).padStart(2, '0')} acadêmicos</p>
      </div>
      {projects.map((project, index) => <ProjectScreen key={project.id} project={project} index={index} total={projects.length} />)}
    </section>
  )
}

export default Projetos
