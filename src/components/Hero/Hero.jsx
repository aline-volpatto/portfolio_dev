import photo from '../../assets/imagens/foto-aline.jpg'
import CodeMark from '../CodeMark/CodeMark'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.content}`}>
        <div className={styles.heroIdentity}>
          <h1 id="hero-title">Aline<br />Volpatto</h1>
          <p className={styles.eyebrow}>Desenvolvedora Full Stack Júnior</p>
        </div>
        <div className={styles.codeMarkGap}>
          <CodeMark />
        </div>
        <div className={styles.heroRow}>
          <div className={styles.actions}>
            <div className={styles.codeMarkColumn}>
              <CodeMark />
            </div>
            <div className={styles.actionLinks}>
              <a className={styles.primary} href="#projetos">Ver projetos ↓</a>
              <a className={styles.secondary} href="https://github.com/aline-volpatto" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span className={styles.linkArrow} aria-hidden="true">↗</span></a>
              <a className={styles.secondary} href="https://www.linkedin.com/in/aline-volpatto-95b991294" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span className={styles.linkArrow} aria-hidden="true">↗</span></a>
            </div>
          </div>
          <img className={styles.photo} src={photo} alt="Foto de Aline Volpatto" loading="eager" fetchPriority="high" />
        </div>
      </div>
    </section>
  )
}

export default Hero
