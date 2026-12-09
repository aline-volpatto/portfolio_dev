import styles from './Contact.module.css'

function Contact() {
  return (
    <section id="contato" className={styles.contact} aria-labelledby="contact-title">
      <div className={`container ${styles.container}`}>
        <p className={styles.eyebrow}>Contato</p>
        <h2 id="contact-title">Vamos construir <span>algo juntos?</span></h2>
        <p className={styles.availabilityText}>Disponível para home office, híbrido ou presencial em Tijucas e região.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="mailto:acvolpatto@gmail.com">acvolpatto@gmail.com</a>
          <a className={styles.secondary} href="/curriculo-aline-volpatto.pdf" download="Aline-Volpatto-Curriculo.pdf">Baixar currículo</a>
        </div>
        <footer className={styles.footer}>
          <span>© 2026 Aline Volpatto</span>
          <span>Tijucas, SC</span>
        </footer>
      </div>
    </section>
  )
}

export default Contact
