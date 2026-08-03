'use client'

import { useContext } from 'react'
import FavoriteList from '@/app/components/FavoriteList/FavoriteList'
import { FavoritesContext } from '@/app/context/Favorites/FavoritesProvider'

export default function FavoritesPage() {
  const { favorites } = useContext(FavoritesContext)

  return (
    <div className='container p-4 p-md-5'>
      <FavoriteList products={favorites} />
    </div>
  )
}
