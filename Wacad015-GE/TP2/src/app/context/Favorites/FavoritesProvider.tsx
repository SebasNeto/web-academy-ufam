'use client'

import {
  createContext,
  ReactNode,
  useContext,
  useMemo,
} from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import {
  addFavorite as addFavoriteRequest,
  getFavorites,
  removeFavorite as removeFavoriteRequest,
} from '@/app/services/favorites'
import { Product } from '@/app/types/products'

interface FavoritesContextData {
  favorites: Product[]
  totalFavoritesValue: number
  isFavoritesLoading: boolean
  isFavoritesError: boolean
  isAddFavoritePending: boolean
  isRemoveFavoritePending: boolean
  checkIsFavorite: (id: string) => boolean
  addFavorite: (product: Product) => void
  removeFavorite: (id: string) => void
}

interface FavoritesProviderProps {
  children: ReactNode
}

export const FavoritesContext = createContext<FavoritesContextData>({
  favorites: [],
  totalFavoritesValue: 0,
  isFavoritesLoading: false,
  isFavoritesError: false,
  isAddFavoritePending: false,
  isRemoveFavoritePending: false,
  checkIsFavorite: () => false,
  addFavorite: () => ({}),
  removeFavorite: () => ({}),
})

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const {
    data: favorites = [],
    isPending: isFavoritesLoading,
    isError: isFavoritesError,
    refetch: refetchFavorites,
  } = useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites,
  })

  const addFavoriteMutation = useMutation({
    mutationFn: addFavoriteRequest,
    onSuccess: (product) => {
      toast.success(`${product.nome} foi adicionado aos favoritos.`)
      void refetchFavorites()
    },
    onError: () => {
      toast.error('Não foi possível adicionar o produto aos favoritos.')
    },
  })

  const removeFavoriteMutation = useMutation({
    mutationFn: ({ id }: { id: string; name: string }) =>
      removeFavoriteRequest(id),
    onSuccess: (_, product) => {
      toast.success(`${product.name} foi removido dos favoritos.`)
      void refetchFavorites()
    },
    onError: () => {
      toast.error('Não foi possível remover o produto dos favoritos.')
    },
  })

  const checkIsFavorite = (id: string): boolean =>
    favorites.some((favorite) => favorite.id === id)

  const addFavorite = (product: Product): void => {
    if (checkIsFavorite(product.id)) {
      toast.info(`${product.nome} já está nos favoritos.`)
      return
    }

    addFavoriteMutation.mutate(product)
  }

  const removeFavorite = (id: string): void => {
    const product = favorites.find((favorite) => favorite.id === id)
    removeFavoriteMutation.mutate({
      id,
      name: product?.nome ?? 'Produto',
    })
  }

  const totalFavoritesValue = useMemo(
    () =>
      favorites.reduce(
        (total, favorite) => total + Number(favorite.preco),
        0,
      ),
    [favorites],
  )

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        totalFavoritesValue,
        isFavoritesLoading,
        isFavoritesError,
        isAddFavoritePending: addFavoriteMutation.isPending,
        isRemoveFavoritePending: removeFavoriteMutation.isPending,
        checkIsFavorite,
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavoritesContext() {
  return useContext(FavoritesContext)
}
