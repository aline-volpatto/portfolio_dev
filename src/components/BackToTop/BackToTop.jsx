import useScrollPosition from '../../hooks/useScrollPosition'
import styles from './BackToTop.module.css'

function BackToTop() {
  const scrollY = useScrollPosition()
  const visible = scrollY > 600

  function handleClick() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    document.querySelector('a[href="#top"]')?.focus({ preventScroll: true })
  }

  return (
    <button
      className={`${styles.button} ${visible ? styles.visible : ''}`}
      type="button"
      aria-label="Voltar ao topo"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m5 12 7-7 7 7M12 5v14" />
      </svg>
    </button>
  )
}

export default BackToTop
