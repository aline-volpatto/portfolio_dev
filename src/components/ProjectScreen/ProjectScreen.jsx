import { useCallback, useRef, useState } from 'react'
import Modal from '../modal/Modal'
import styles from './ProjectScreen.module.css'

function ProjectScreen({ project, index, total }) {
  const [modalOpen, setModalOpen] = useState(false)
  const lastTriggerRef = useRef(null)
  const isLive = project.status === 'Em produção'

  function openModal(event) {
    lastTriggerRef.current = event.currentTarget
    setModalOpen(true)
  }

  const closeModal = useCallback(() => setModalOpen(false), [])

  return (
    <section className={styles.screen} aria-label={`Projeto ${project.name}`}>
      <div className={styles.transition}>
        <span>{String(index + 1).padStart(2, '0')} <i>/ {String(total).padStart(2, '0')}</i></span>
        <strong>{project.name}</strong>
        <span className={styles.status}><b className={isLive ? styles.live : ''} />{project.status}</span>
      </div>
      <div className={styles.content}>
        <div className={styles.projectDetails}>
          <div className={styles.projectTopRow}>
            <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className={`${styles.detailStatus} ${isLive ? styles.live : ''}`}><b className={isLive ? styles.live : ''} />{project.status}</span>
          </div>
          <h3>{project.name}</h3>
          <p className={styles.description}>{project.description}</p>
          <div className={styles.stack} aria-label={`Tecnologias usadas em ${project.name}`}>
            {project.stack.split(' · ').map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className={styles.links}>
            {project.website && <a href={project.website} target="_blank" rel="noreferrer">Website ↗</a>}
            {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            {project.privateCode && <span className={styles.private}>Código privado (cliente)</span>}
            {project.video && <button type="button" onClick={openModal}>Demonstração ▶</button>}
          </div>
        </div>
        <div className={styles.panel} style={{ backgroundColor: project.panelColor }}>
          <figure className={styles.browser}>
            <div className={styles.browserBar}>
              <div className={styles.dots} aria-hidden="true"><span /><span /><span /></div>
              <span className={styles.address}>{project.displayUrl}</span>
            </div>
            <img
              src={project.image}
              alt={`Captura de tela do projeto ${project.name}`}
              loading="lazy"
              style={{ objectFit: project.imageFit, backgroundColor: project.background }}
            />
          </figure>
        </div>
      </div>
      <Modal aberto={modalOpen} aoFechar={closeModal} tipo="video" titulo={project.name} videoUrl={project.video} botaoQueAbriu={lastTriggerRef} />
    </section>
  )
}

export default ProjectScreen
