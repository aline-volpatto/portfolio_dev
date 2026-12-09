import photo from '../../assets/imagens/foto-aline.jpg'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.content}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Desenvolvedora Full Stack Júnior</p>
          <h1 id="hero-title">Aline<br />Volpatto</h1>
          <div className={styles.actions}>
            <a className={styles.primary} href="#projetos">Ver projetos ↓</a>
          <a className={styles.secondary} href="https://github.com/aline-volpatto" target="_blank" rel="noreferrer"><span>GitHub</span><span className={styles.linkArrow} aria-hidden="true">↗</span></a>
          <a className={styles.secondary} href="https://www.linkedin.com/in/aline-volpatto-95b991294" target="_blank" rel="noreferrer"><span>LinkedIn</span><span className={styles.linkArrow} aria-hidden="true">↗</span></a>
          </div>
        </div>
        <img className={styles.photo} src={photo} alt="Foto de Aline Volpatto" loading="eager" fetchPriority="high" />
      </div>
    </section>
  )
}

export default Hero
