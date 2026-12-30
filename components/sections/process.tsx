import { DepthFrame, Reveal } from '@/components/motion/editorial-motion'
import { SectionMedia } from '@/components/sections/section-media'

const stages = [
  {
    title: 'Cultivo',
    image: '/images/editorial/cultivo.webp',
    alt: 'Cerezas verdes creciendo en una rama de café',
    description: 'Cultivamos bajo sombra a más de 1.750 msnm. El clima frío y la altitud generan granos más densos, con mayor concentración de azúcares y complejidad de sabor.',
  },
  {
    title: 'Cosecha selectiva',
    image: '/images/editorial/cosecha.webp',
    alt: 'Cerezas maduras de café de color rojo',
    description: 'Cada cereza se recolecta a mano en su punto óptimo de maduración. Solo seleccionamos las cerezas rojas, garantizando uniformidad y calidad desde el primer paso.',
  },
  {
    title: 'Secado',
    image: '/images/editorial/secado.webp',
    alt: 'Cerezas de café extendidas sobre una superficie de secado cubierta',
    description: 'El secado es una etapa esencial en el desarrollo y la conservación de las cualidades del grano.',
  },
]

export function ProcessSection() {
  return (
    <section id="proceso" className="drip-process scroll-mt-24">
      <div className="drip-editorial-shell">
        <Reveal className="drip-process-heading">
          <p className="drip-eyebrow">Nuestro proceso</p>
          <h2>Del fruto <em>al grano.</em></h2>
          <p>Conoce el camino de nuestro café, desde el cultivo hasta la taza.</p>
        </Reveal>
        <div className="drip-process-grid">
          {stages.map((stage, index) => (
            <Reveal key={stage.title} className="drip-stage" delay={index * 130}>
              <article>
                <DepthFrame className="drip-stage-photo">
                  <img src={stage.image} alt={stage.alt} loading="lazy" decoding="async" />
                </DepthFrame>
                <div className="drip-stage-caption">
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="drip-process-finish">
          <DepthFrame className="drip-finish-photo">
            <SectionMedia section="process" fallbackSrc="/images/process.png" alt="Proceso artesanal de café" className="h-full w-full" />
          </DepthFrame>
          <div className="drip-finish-copy">
            <h3>Tueste artesanal</h3>
            <p>Tostamos en pequeños lotes para controlar cada segundo del proceso. Buscamos perfiles que resalten las cualidades naturales del grano, no que las enmascaren.</p>
            <h3>Empaque fresco</h3>
            <p>Empacamos inmediatamente después del tueste con válvula desgasificadora. Enviamos directo a tu puerta para que recibas el café en su punto óptimo de frescura.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
