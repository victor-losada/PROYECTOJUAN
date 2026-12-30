'use client'

import { useState } from 'react'
import { Reveal } from '@/components/motion/editorial-motion'
import { ProductCard } from './product-card'
import { Button } from '@/components/ui/button'
import {
  CATEGORIAS,
  SUBCATEGORIAS,
  type Categoria,
  type Producto,
} from '@/lib/types'
import { cn } from '@/lib/utils'

interface ProductsGridProps {
  productos: Producto[]
}

export function ProductsGrid({ productos }: ProductsGridProps) {
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria>('todos')
  const [subcategoriaActiva, setSubcategoriaActiva] = useState<string | null>(
    null,
  )

  const productosFiltrados = productos.filter((p) => {
    if (categoriaActiva === 'todos') return true

    if (subcategoriaActiva) {
      return (
        p.categoria === categoriaActiva &&
        p.subcategoria === subcategoriaActiva
      )
    }

    return p.categoria === categoriaActiva
  })

  return (
    <section id="productos" className="drip-catalog scroll-mt-24">
      <div className="drip-editorial-shell">
        <Reveal className="drip-catalog-heading">
          <div>
            <p className="drip-eyebrow">Nuestra tienda</p>
            <h2>Café de <em>origen único.</em></h2>
          </div>
          <p>Cada bolsa viene directamente de nuestra finca, tostada en pequeños lotes para garantizar frescura y calidad excepcional.</p>
        </Reveal>

        {/* Category Filters */}
        <div className="drip-catalog-filters" role="group" aria-label="Categorías">
          {CATEGORIAS.map((categoria) => (
            <Button
              key={categoria.value}
              variant="ghost"
              size="sm"
              aria-pressed={categoriaActiva === categoria.value}
              onClick={() => {
                setCategoriaActiva(categoria.value)
                setSubcategoriaActiva(null)
              }}
              className={cn(
                'drip-filter',
                categoriaActiva === categoria.value
                  ? 'drip-filter-active'
                  : 'drip-filter-inactive',
              )}
            >
              {categoria.label.toUpperCase()}
            </Button>
          ))}
        </div>

        {/* Subcategory Filters */}
        {categoriaActiva !== 'todos' && SUBCATEGORIAS[categoriaActiva] && (
          <div className="drip-subfilters" role="group" aria-label="Subcategorías">
            <Button variant="ghost" size="sm" aria-pressed={subcategoriaActiva === null}
              onClick={() => setSubcategoriaActiva(null)}
              className={cn('drip-filter', subcategoriaActiva === null && 'drip-filter-active')}>Todos</Button>
            {SUBCATEGORIAS[categoriaActiva].map((sub) => (
              <Button
                key={sub.value}
                variant="ghost"
                size="sm"
                aria-pressed={subcategoriaActiva === sub.value}
                onClick={() => setSubcategoriaActiva(sub.value)}
                className={cn(
                  'drip-filter',
                  subcategoriaActiva === sub.value
                    ? 'drip-filter-active'
                    : 'drip-filter-inactive',
                )}
              >
                {sub.label}
              </Button>
            ))}
          </div>
        )}

        <p className="drip-results-count" aria-live="polite">{productosFiltrados.length} {productosFiltrados.length === 1 ? 'producto' : 'productos'}</p>
        <div className="drip-catalog-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productosFiltrados.map((producto) => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>

        {productosFiltrados.length === 0 && (
          <div className="text-center py-12">
            <p className="text-stone-500">
              No hay productos disponibles en esta categoría.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
