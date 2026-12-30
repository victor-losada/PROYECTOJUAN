'use client'

import Link from 'next/link'
import { Plus, ArrowUpRight } from 'lucide-react'
import { useState, useId } from 'react'
import { DepthFrame, Reveal } from '@/components/motion/editorial-motion'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-provider'
import type { Producto } from '@/lib/types'
import { canAddCartLine } from '@/lib/cart-line'
import { getMuestrasList } from '@/lib/muestras'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  producto: Producto
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function ProductCard({ producto }: ProductCardProps) {
  const { addItem, setIsOpen, items } = useCart()
  const muestras = getMuestrasList(producto)
  const [selectedSample, setSelectedSample] = useState('')
  const sampleSelectId = useId()

  const handleAddToCart = () => {
    const check = canAddCartLine(items, producto, false)
    if (!check.ok) {
      toast.error(check.message)
      return
    }
    addItem(producto, { esMuestra: false })
    toast.success(`${producto.nombre} agregado al carrito`)
    setIsOpen(true)
  }

  const handleAddMuestra = (muestraId: number) => {
    const check = canAddCartLine(items, producto, true, muestraId)
    if (!check.ok) {
      toast.error(check.message)
      return
    }
    addItem(producto, { esMuestra: true, muestraId })
    const m = muestras.find((x) => Number(x.id) === muestraId)
    toast.success(
      m
        ? `Muestra ${m.cantidad} g añadida al carrito`
        : 'Muestra añadida al carrito',
    )
    setIsOpen(true)
  }

  const isOutOfStock = producto.stock <= 0
  const isNotAvailable = producto.disponible === false
  const canPurchase = !isOutOfStock && !isNotAvailable

  const detailHref = `/producto/${producto.id}`

  return (
    <Reveal className="drip-product-reveal">
      <article className="drip-product-card group">
        <Link href={detailHref} className="drip-product-media block" aria-label={`Ver ficha de ${producto.nombre}`}>
          <DepthFrame className="h-full">
            <img src={producto.imagen_url || '/images/placeholder-coffee.jpg'} alt={producto.nombre}
              loading="lazy" decoding="async" className={cn('h-full w-full object-cover', !canPurchase && 'grayscale')} />
          </DepthFrame>
          {producto.categoria === 'ofertas' && canPurchase && <span className="drip-product-badge">Oferta</span>}
          {!canPurchase && (
            <div className="drip-product-unavailable">
              <span>{isNotAvailable ? 'No disponible' : 'Agotado'}</span>
            </div>
          )}
          <span className="drip-product-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </Link>
        <div className="drip-product-info">
          <Link href={detailHref} className="block space-y-2">
            <p className="drip-product-category">
              {producto.categoria === 'granos' && 'Granos enteros'}
              {producto.categoria === 'molido' && 'Molido'}
              {producto.categoria === 'accesorios' && 'Accesorios'}
              {producto.categoria === 'ofertas' && 'Ofertas'}
              {producto.categoria === 'regional_huila' && 'Regional Huila'}
              {producto.categoria === 'varietales' && 'Varietales'}
              {producto.categoria === 'cofermentados' && 'Cofermentados'}
            </p>
            <h3>{producto.nombre}</h3>
            {producto.descripcion && <p className="drip-product-description line-clamp-2">{producto.descripcion}</p>}
          </Link>
          <div className="drip-product-price">
            <p>{formatPrice(producto.precio)}</p>
            <Link href={detailHref}>Ver ficha <ArrowUpRight size={13} /></Link>
          </div>
          {canPurchase && (
            <div className="drip-product-actions">
              <Button type="button" onClick={handleAddToCart} className="drip-add-product">
                <Plus className="h-4 w-4" /> Agregar al carrito
              </Button>
              {muestras.length > 0 && (
                <div className="drip-sample-control">
                  <label htmlFor={sampleSelectId}>Muestras disponibles ({muestras.length})</label>
                  <select id={sampleSelectId} value={selectedSample} onChange={(e) => setSelectedSample(e.target.value)}>
                    <option value="" disabled>Elige una muestra</option>
                    {muestras.map((m) => (
                      <option key={m.id} value={String(m.id)}>{m.cantidad} g — {formatPrice(Number(m.precio))}</option>
                    ))}
                  </select>
                  <Button type="button" variant="outline" className="drip-add-sample"
                    disabled={!muestras.some((m) => String(m.id) === selectedSample)}
                    onClick={() => handleAddMuestra(Number(selectedSample))}>
                    <Plus className="h-4 w-4" /> Agregar muestra
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}
