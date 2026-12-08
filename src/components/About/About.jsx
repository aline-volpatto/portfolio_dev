import { skillGroups } from '../../data/skills'
import { timeline } from '../../data/timeline'
import styles from './About.module.css'

function About() {
  return (
    <section id="sobre" className={styles.about} aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <h2 id="about-title">Sobre</h2>
          <p className={styles.lead}>Sou desenvolvedora full stack júnior e gosto de construir aplicações web completas: da interface em React à API em Node.js e ao banco PostgreSQL.</p>
          <p className={styles.body}>Trabalhei como desenvolvedora numa startup de IA jurídica e uso agentes de IA no dia a dia, sempre com testes e revisão antes de cada entrega. Antes da tecnologia, passei 11 anos em controle técnico, auditoria e compliance, e trouxe de lá o cuidado com processo e documentação.</p>
          <ul className={styles.timeline}>
            {timeline.map((item) => (
              <li key={`${item.date}-${item.title}`}>
                <time>{item.date}</time>
                <div><strong>{item.title}</strong><span>{item.detail}</span></div>
              </li>
            ))}
          </ul>
        </div>
        <aside>
          <h3>Habilidades</h3>
          <div className={styles.skills}>
            {skillGroups.map((group) => (
              <div className={styles.skillGroup} key={group.label}>
                <p>{group.label}</p>
                <div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default About
