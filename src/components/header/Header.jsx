import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.logo} href="#top">aline<span>.</span>volpatto</a>
        <nav aria-label="Principal">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="/curriculo-aline-volpatto.pdf">Currículo</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className={styles.availability}>
          <span aria-hidden="true" />
          Disponível · Tijucas, SC
        </div>
      </div>
    </header>
  )
}

export default Header
