'use client'

import { useFavoritesContext } from '@/app/context/Favorites/FavoritesProvider'
import { Product } from '@/app/types/products'

interface FavoriteItemProps {
  product: Product
}

export default function FavoriteItem({ product }: FavoriteItemProps) {
  const { removeFavorite, isRemoveFavoritePending } = useFavoritesContext()

  return (
    <tr>
      <td>{product.nome}</td>
      <td>R$ {Number(product.preco).toFixed(2)}</td>
      <td>
        <button
          className='btn btn-danger btn-sm'
          type='button'
          disabled={isRemoveFavoritePending}
          onClick={() => removeFavorite(product.id)}
        >
          {isRemoveFavoritePending ? 'Excluindo...' : 'Excluir'}
        </button>
      </td>
    </tr>
  )
}
