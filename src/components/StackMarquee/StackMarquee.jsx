import styles from './StackMarquee.module.css'

const stack = ['React', 'Node.js', 'PostgreSQL', 'Claude Code', 'Vitest', 'Azure DevOps', 'GitHub Actions', 'Python (estudando)']

function StackMarquee() {
  return (
    <div className={styles.marquee} aria-label="Tecnologias">
      <div className={styles.track}>
        <ul>{stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <ul aria-hidden="true">{stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  )
}

export default StackMarquee
