'use client'

import { useContext } from 'react'
import { toast } from 'react-toastify'
import { FavoritesContext } from '@/app/context/Favorites/FavoritesProvider'
import { Product } from '@/app/types/products'

interface FavoriteItemProps {
  product: Product
}

export default function FavoriteItem({ product }: FavoriteItemProps) {
  const { setFavorites } = useContext(FavoritesContext)

  const removeFavorite = (): void => {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((favorite) => favorite.id !== product.id),
    )
    toast.success(`${product.nome} foi removido dos favoritos.`)
  }

  return (
    <tr>
      <td>{product.nome}</td>
      <td>R$ {Number(product.preco).toFixed(2)}</td>
      <td>
        <button
          className='btn btn-danger btn-sm'
          type='button'
          onClick={removeFavorite}
        >
          Excluir
        </button>
      </td>
    </tr>
  )
}
