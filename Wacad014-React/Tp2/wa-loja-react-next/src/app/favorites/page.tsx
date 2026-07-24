'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import FavoriteList from '@/app/components/FavoriteList/FavoriteList'
import { getFavorites, removeFavorite } from '@/app/services/favorites'

export default function FavoritesPage() {
  const queryClient = useQueryClient()
  const {
    data: favorites = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites,
  })
  const removeMutation = useMutation({
    mutationFn: removeFavorite,
    onSuccess: () => {
      toast.success('Produto removido dos favoritos.')
      void queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
    onError: () => {
      toast.error('Não foi possível remover o produto dos favoritos.')
    },
  })

  return (
    <div className='container p-4 p-md-5'>
      {isPending && (
        <div className='alert alert-info' role='status'>
          Carregando favoritos...
        </div>
      )}
      {isError && (
        <div className='alert alert-danger' role='alert'>
          <p>Não foi possível carregar os favoritos.</p>
          <button
            className='btn btn-outline-danger'
            type='button'
            onClick={() => void refetch()}
          >
            Tentar novamente
          </button>
        </div>
      )}
      {!isPending && !isError && (
        <FavoriteList
          products={favorites}
          removeFavorite={(id) => removeMutation.mutate(id)}
          removingId={
            removeMutation.isPending ? removeMutation.variables : undefined
          }
        />
      )}
    </div>
  )
}

