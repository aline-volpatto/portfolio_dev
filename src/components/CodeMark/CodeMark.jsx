import styles from './CodeMark.module.css'

function CodeMark({ className = '' }) {
  return (
    <span className={`${styles.mark} ${className}`} aria-hidden="true">
      &lt;/&gt;<span className={styles.caret} />
    </span>
  )
}

export default CodeMark
