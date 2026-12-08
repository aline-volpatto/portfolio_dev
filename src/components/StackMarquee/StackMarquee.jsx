import styles from './StackMarquee.module.css'

const stack = ['React', 'Node.js', 'PostgreSQL', 'Claude Code', 'Vitest', 'Azure DevOps', 'GitHub Actions', 'Python (estudando)']

function StackMarquee() {
  return (
    <div className={styles.marquee} aria-label="Tecnologias">
      <div className={styles.track}>
        <div>{stack.map((item) => <span key={item}>✦ {item}</span>)}</div>
        <div aria-hidden="true">{stack.map((item) => <span key={item}>✦ {item}</span>)}</div>
      </div>
    </div>
  )
}

export default StackMarquee
