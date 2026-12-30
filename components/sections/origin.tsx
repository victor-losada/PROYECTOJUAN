import { SectionMedia } from '@/components/sections/section-media'
import { DepthFrame, Reveal } from '@/components/motion/editorial-motion'

export function Origin() {
  return (
    <section id="origen" className="drip-origin scroll-mt-24">
      <div className="drip-editorial-shell">
        <Reveal>
          <div className="drip-origin-heading">
            <p className="drip-eyebrow">Nuestro origen · Huila, Colombia</p>
            <h2>Una finca, una familia,<br className="hidden sm:block" /> <em>un café excepcional.</em></h2>
          </div>
        </Reveal>
        <div className="drip-origin-layout">
          <Reveal className="drip-origin-visual" direction="left">
            <DepthFrame className="drip-landscape">
              <SectionMedia
                section="origin"
                fallbackSrc="/images/editorial/huila-landscape.jpeg"
                alt="Montañas y fincas cafeteras al atardecer en Huila"
                className="h-full w-full"
              />
            </DepthFrame>
            <Reveal className="drip-producer" direction="right" delay={160}>
              <DepthFrame className="h-full">
                <img src="/images/editorial/producer.webp" alt="Productor con cerezas de café recién recolectadas" loading="lazy" decoding="async" width={960} height={1280} />
              </DepthFrame>
            </Reveal>
          </Reveal>
          <Reveal className="drip-origin-story" direction="right" delay={100}>
            <div>
              <h3>Origen familiar</h3>
              <p>Nuestra finca se encuentra en las montañas de Huila, Colombia, a más de 1.700 metros sobre el nivel del mar. Aquí, tres generaciones han cuidado estas tierras con la misma pasión: producir un café que <em>hable por sí mismo.</em></p>
            </div>
            <div>
              <h3>Trazabilidad total</h3>
              <p>Cada bolsa que recibes viene de un solo origen, una sola finca. Sabemos exactamente de qué lote proviene cada grano, cómo fue procesado y cuándo fue tostado. No hay intermediarios ni mezclas. Solo café puro de nuestra tierra.</p>
            </div>
            <dl className="drip-origin-stats">
              <div><dt>MSNM de altitud</dt><dd>+1.750</dd></div>
              <div><dt>Generaciones</dt><dd>3</dd></div>
              <div><dt>Una sola finca</dt><dd>100%</dd></div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
