import Link from 'next/link'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import { Reveal } from '@/components/motion/editorial-motion'

const links = [
  { href: '/#productos', label: 'Tienda' },
  { href: '/#origen', label: 'Origen' },
  { href: '/#proceso', label: 'Proceso' },
  { href: '/seguimiento', label: 'Mi pedido' },
]

export function Footer() {
  return (
    <footer id="contacto" className="drip-footer">
      <div className="drip-editorial-shell">
        <div className="drip-footer-grid">
          <Reveal>
            <Link href="/" className="drip-footer-brand">Drip coffee</Link>
            <p className="drip-footer-description">
              Café de especialidad de una sola finca. Desde las montañas de Huila, Colombia, hasta tu taza.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="drip-footer-heading">Explorar</h2>
            <nav aria-label="Enlaces del pie de página" className="drip-footer-links">
              {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            </nav>
          </Reveal>

          <Reveal delay={160}>
            <h2 className="drip-footer-heading">Contacto</h2>
            <div className="drip-footer-contact">
              <a href="tel:+573001234567"><Phone aria-hidden="true" /><span>+57 300 123 4567</span></a>
              <a href="mailto:hola@coffejuancho.com"><Mail aria-hidden="true" /><span>hola@coffejuancho.com</span></a>
              <div><MapPin aria-hidden="true" /><span>Finca VellaVista, Huila, Colombia</span></div>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <h2 className="drip-footer-heading">Síguenos</h2>
            <div className="drip-footer-social">
              <a href="https://www.instagram.com/juan_guzman_coffee/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
              <a href="https://www.facebook.com/profile.php?id=100093437017212&ref=PROFILE_EDIT_xav_ig_profile_page_web#" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook className="h-5 w-5" /></a>
            </div>
          </Reveal>
        </div>
        <div className="drip-footer-bottom">
          &copy; {new Date().getFullYear()} CoffeJuancho. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
