import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from './Modal.module.css'

function Modal({ aberto, aoFechar, tipo, titulo, videoUrl, texto, botaoQueAbriu: lastTriggerRef }) {
    const botaoFechar = useRef(null)
    const wasOpenRef = useRef(false)

    useEffect(() => {
        if (!aberto) {
            if (wasOpenRef.current) {
                lastTriggerRef.current?.focus({ preventScroll: true })
                lastTriggerRef.current = null
            }
            wasOpenRef.current = false
            return undefined
        }

        wasOpenRef.current = true
        botaoFechar.current?.focus({ preventScroll: true })

        const aoPressionarTecla = (evento) => {
            if (evento.key === 'Escape') {
                aoFechar()
            }
        }

        document.addEventListener('keydown', aoPressionarTecla)
        document.body.style.overflow = 'hidden'

        return () => {
            document.removeEventListener('keydown', aoPressionarTecla)
            document.body.style.overflow = ''
        }
    }, [aberto, aoFechar, lastTriggerRef])

    if (!aberto) return null

    return createPortal(
        <div
                className={styles.overlay}
                onClick={aoFechar}
                role="dialog"
                aria-modal="true"
                aria-label={titulo}
            >
                <div
                    className={styles.conteudo}
                    onClick={(evento) => evento.stopPropagation()}
                >
                    <button
                        type="button"
                        className={styles.botaoFechar}
                        ref={botaoFechar}
                        onClick={aoFechar}
                        aria-label="Fechar"
                    >
                        &times;
                    </button>

                    <h3 className={styles.titulo}>
                        {titulo}
                    </h3>

                    {tipo === 'video' && (
                        <div className={styles.videoWrapper}>
                            <video
                                className={styles.video}
                                controls
                                playsInline
                            >
                                <source
                                    src={videoUrl}
                                    type="video/mp4"
                                />
                                Seu navegador não suporta a reprodução de vídeos.
                            </video>
                        </div>
                    )}

                    {tipo === 'texto' && (
                        <p className={styles.texto}>
                            {texto}
                        </p>
                    )}
                </div>
            </div>,
        document.body,
    )
}

export default Modal
