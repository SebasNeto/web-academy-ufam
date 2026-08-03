'use client'

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from 'react'
import { Product } from '@/app/types/products'

interface FavoritesContextData {
  favorites: Product[]
  setFavorites: Dispatch<SetStateAction<Product[]>>
}

interface FavoritesProviderProps {
  children: ReactNode
}

export const FavoritesContext = createContext<FavoritesContextData>({
  favorites: [],
  setFavorites: () => ({}),
})

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Product[]>([])

  return (
    <FavoritesContext.Provider value={{ favorites, setFavorites }}>
      {children}
    </FavoritesContext.Provider>
  )
}
