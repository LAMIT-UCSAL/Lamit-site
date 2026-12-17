import { useEffect, useRef, useState } from 'react'

// Galeria de telas da página do projeto. Sem gallery, a seção não aparece.
// A imagem ampliada usa o <dialog> nativo (showModal): Esc fecha, o foco fica preso dentro e
// volta para a miniatura ao fechar. Clique fora da imagem também fecha; setas navegam.
function ProjectGallery({ gallery = [], projectName }) {
  const dialogRef = useRef(null)
  const [current, setCurrent] = useState(null)
  const total = gallery.length

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (current !== null && !dialog.open) dialog.showModal()
    if (current === null && dialog.open) dialog.close()
  }, [current])

  if (total === 0) return null

  const go = (step) => setCurrent((index) => (index + step + total) % total)

  const handleKeyDown = (event) => {
    if (total < 2) return
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  }

  // Clique no próprio <dialog> (fora da figura) = clique no fundo escuro
  const handleClick = (event) => {
    if (event.target === dialogRef.current) setCurrent(null)
  }

  const shot = current !== null ? gallery[current] : null

  return (
    <section className="project-gallery" aria-labelledby="project-gallery-title">
      <h2 id="project-gallery-title" className="project-section-title">
        Telas do protótipo
      </h2>

      <ul className="project-gallery__grid">
        {gallery.map((image, index) => (
          <li key={image.src}>
            <button type="button" className="project-gallery__thumb" onClick={() => setCurrent(index)} aria-label={`Ampliar: ${image.alt}`}>
              <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="project-lightbox"
        aria-label={`Telas do protótipo de ${projectName}`}
        onClose={() => setCurrent(null)}
        onKeyDown={handleKeyDown}
        onClick={handleClick}
      >
        {shot && (
          <figure className="project-lightbox__figure">
            <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} />
            <figcaption>
              <span>{shot.alt}</span>
              {total > 1 && (
                <span className="project-lightbox__count">
                  {current + 1} de {total}
                </span>
              )}
            </figcaption>
          </figure>
        )}

        <button type="button" className="project-lightbox__btn project-lightbox__close" onClick={() => setCurrent(null)} aria-label="Fechar">
          <span aria-hidden="true">✕</span>
        </button>
        {total > 1 && (
          <>
            <button type="button" className="project-lightbox__btn project-lightbox__prev" onClick={() => go(-1)} aria-label="Tela anterior">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" className="project-lightbox__btn project-lightbox__next" onClick={() => go(1)} aria-label="Próxima tela">
              <span aria-hidden="true">→</span>
            </button>
          </>
        )}
      </dialog>
    </section>
  )
}

export default ProjectGallery
