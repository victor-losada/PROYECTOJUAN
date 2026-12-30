import { MessageCircle } from 'lucide-react'
import type { Resena } from '@/lib/types'
import { Reveal } from '@/components/motion/editorial-motion'

export function Reviews({ resenas }: { resenas: Resena[] }) {
  const reviews = resenas.slice(0, 3)
  return (
    <section id="resenas" className="drip-reviews scroll-mt-24">
      <div className="drip-editorial-shell">
        <Reveal className="drip-reviews-heading">
          <p className="drip-eyebrow">Testimonios</p>
          <h2>Lo que dicen <em>nuestros clientes.</em></h2>
        </Reveal>
        {reviews.length ? (
          <div className="drip-review-grid">
            {reviews.map((review, index) => (
              <Reveal key={review.id} delay={index * 110}>
                <figure className="drip-review">
                  <div className="drip-quote" aria-hidden="true">“</div>
                  {review.comentario && <blockquote>{review.comentario}</blockquote>}
                  {Number.isFinite(review.calificacion) && <p aria-label={`Calificación: ${review.calificacion} de 5`} className="drip-rating">{'★'.repeat(Math.max(0, Math.min(5, Math.floor(review.calificacion))))}</p>}
                  <figcaption>{review.nombre_cliente}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="drip-review-empty">
              <MessageCircle className="h-7 w-7" aria-hidden="true" />
              <p>Todavía no hay reseñas.</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
