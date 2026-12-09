import { useEffect, useRef, useState } from 'react'
import styles from './Header.module.css'
 
function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const menuRef = useRef(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('portfolio-menu-toggle', { detail: { open: menuOpen } }))
    if (!menuOpen) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus({ preventScroll: true })
      }
      wasOpenRef.current = false
      return undefined
    }

    const links = [...(menuRef.current?.querySelectorAll('a') || [])]
    wasOpenRef.current = true
    links[0]?.focus({ preventScroll: true })

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return
      const focusable = [menuButtonRef.current, ...links].filter(Boolean)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus({ preventScroll: true })
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus({ preventScroll: true })
      }
    }

    function handleResize() {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
      window.dispatchEvent(new CustomEvent('portfolio-menu-toggle', { detail: { open: false } }))
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className={`${styles.header} ${menuOpen ? styles.menuOpen : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.logo} href="#top">aline<span>.</span>volpatto</a>
        <button
          className={styles.menuButton}
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
           aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Fechar' : 'Menu'}</span>
          <span className={`${styles.menuIcon} ${menuOpen ? styles.menuIconOpen : ''}`} aria-hidden="true"><i /><i /><i /></span>
        </button>
         <div
           className={styles.menuPanel}
           data-open={menuOpen}
           id="mobile-menu"
           ref={menuRef}
           inert={!menuOpen}
           aria-label="Principal"
         >
           <div className={styles.menuInner}>
             <div className={styles.menuContent}>
               <ul>
               <li><a href="#sobre" onClick={closeMenu}><svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3" /><path d="M5 21a7 7 0 0 1 14 0" /></svg><span>Sobre</span></a></li>
               <li><a href="#projetos" onClick={closeMenu}><svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" /></svg><span>Projetos</span></a></li>
               <li><a href="/curriculo-aline-volpatto.pdf" onClick={closeMenu}><svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l3 3v15H6zM15 3v4h4M12 10v7m-3-3 3 3" /></svg><span>Currículo</span></a></li>
               <li><a href="#contato" onClick={closeMenu}><svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg><span>Contato</span></a></li>
               </ul>
               <a className={styles.resumeLink} href="/curriculo-aline-volpatto.pdf" download="Aline-Volpatto-Curriculo.pdf" onClick={closeMenu}>Baixar currículo</a>
               <a className={styles.emailLink} href="mailto:acvolpatto@gmail.com" onClick={closeMenu}>acvolpatto@gmail.com</a>
             </div>
           </div>
         </div>
      </div>
    </header>
  )
}

export default Header
