import { useRef, useState } from 'react'
import Modal from '../modal/Modal'
import styles from './ProjectScreen.module.css'

function Icon({ type }) {
  if (type === 'play') return <span aria-hidden="true">▶</span>
  if (type === 'github') return <span aria-hidden="true">&lt; &gt;</span>
  return <span aria-hidden="true">◎</span>
}

function ProjectScreen({ project, index, total }) {
  const [modalOpen, setModalOpen] = useState(false)
  const buttonRef = useRef(null)
  const isLive = project.status === 'Em produção'

  function openModal(event) {
    buttonRef.current = event.currentTarget
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
  }

  return (
    <section className={styles.screen} aria-label={`Projeto ${project.name}`}>
      <div className={styles.transition}>
        <span>{String(index + 1).padStart(2, '0')} <i>/ {String(total).padStart(2, '0')}</i></span>
        <strong>{project.name}</strong>
        <span className={styles.status}><b className={isLive ? styles.live : ''} />{project.status}</span>
      </div>
      <div className={styles.stage} style={{ backgroundColor: project.background }}>
        <img className={styles.image} src={project.image} alt={`Captura de tela do projeto ${project.name}`} loading="lazy" style={{ objectFit: project.imageFit }} />
        <div className={`container ${styles.overlay}`}>
          <div className={styles.info}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span>{project.stack}</span>
          </div>
          <div className={styles.actions}>
            {project.website && <a href={project.website} target="_blank" rel="noreferrer"><Icon type="website" />Website</a>}
            {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Icon type="github" />GitHub</a>}
            {project.privateCode && <span className={styles.private}>Código privado (cliente)</span>}
            {project.video && <button ref={buttonRef} type="button" onClick={openModal}><Icon type="play" />Demonstração</button>}
          </div>
        </div>
      </div>
      <Modal aberto={modalOpen} aoFechar={closeModal} tipo="video" titulo={project.name} videoUrl={project.video} botaoQueAbriu={buttonRef} />
    </section>
  )
}

export default ProjectScreen
