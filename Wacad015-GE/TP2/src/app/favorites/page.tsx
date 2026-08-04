'use client'

import FavoriteList from '@/app/components/FavoriteList/FavoriteList'
import { useFavoritesContext } from '@/app/context/Favorites/FavoritesProvider'

export default function FavoritesPage() {
  const {
    favorites,
    totalFavoritesValue,
    isFavoritesLoading,
    isFavoritesError,
  } = useFavoritesContext()

  const formattedTotal = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(totalFavoritesValue)

  return (
    <div className='container p-4 p-md-5'>
      {isFavoritesLoading && (
        <div className='alert alert-info' role='status'>
          Carregando favoritos...
        </div>
      )}
      {isFavoritesError && (
        <div className='alert alert-danger' role='alert'>
          Não foi possível carregar os favoritos.
        </div>
      )}
      {!isFavoritesLoading && !isFavoritesError && (
        <>
          <FavoriteList products={favorites} />
          <div className='card mt-3'>
            <div className='card-body d-flex justify-content-between'>
              <strong>Valor total dos favoritos</strong>
              <span>{formattedTotal}</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
