'use client'

import FavoriteItem from '@/app/components/FavoriteItem/FavoriteItem'
import { Product } from '@/app/types/products'

interface FavoriteListProps {
  products: Product[]
  removeFavorite: (id: string) => void
  removingId?: string
}

export default function FavoriteList({
  products,
  removeFavorite,
  removingId,
}: FavoriteListProps) {
  return (
    <div className='card'>
      <div className='card-body'>
        <h1 className='h5 fw-light mb-4'>Produtos Favoritos</h1>
        <div className='table-responsive'>
          <table className='table align-middle'>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Valor</th>
                <th>Opções</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <FavoriteItem
                  key={product.id}
                  product={product}
                  removeFavorite={removeFavorite}
                  isRemoving={removingId === product.id}
                />
              ))}
              {products.length === 0 && (
                <tr>
                  <td className='text-center text-secondary py-4' colSpan={3}>
                    Nenhum produto foi favoritado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

