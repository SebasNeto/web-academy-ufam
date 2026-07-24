'use client'

import Image from 'next/image'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { addFavorite } from '@/app/services/favorites'
import { Product } from '@/app/types/products'

interface ProductCardProps {
  product: Product
  addToCart: (product: Product) => void
}

export default function ProductCard({
  product,
  addToCart,
}: ProductCardProps) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const photo = product.fotos[0]
  const favoriteMutation = useMutation({
    mutationFn: addFavorite,
    onSuccess: () => {
      toast.success(`${product.nome} foi adicionado aos favoritos.`)
      void queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
    onError: () => {
      toast.error(`Não foi possível favoritar ${product.nome}.`)
    },
  })

  const viewProductDetails = (productName: string): void => {
    const productSlug = productName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')

    router.push(`/product/${encodeURIComponent(productSlug)}`)
  }

  return (
    <div className='col'>
      <article className='card shadow-sm h-100 product-card'>
        <Image
          src={photo.src}
          className='card-img-top product-image'
          alt={photo.titulo}
          width={500}
          height={360}
          sizes='(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw'
          role='button'
          tabIndex={0}
          onClick={() => viewProductDetails(product.nome)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              viewProductDetails(product.nome)
            }
          }}
        />
        <div className='card-body bg-light d-flex flex-column'>
          <h5 className='card-title'>{product.nome}</h5>
          <p className='card-text text-secondary'>R$ {product.preco}</p>
          <button
            className='btn btn-dark d-block w-100 mt-auto'
            type='button'
            onClick={() => addToCart(product)}
          >
            Adicionar no carrinho
          </button>
          <button
            className='btn btn-outline-danger d-block w-100 mt-2'
            type='button'
            disabled={favoriteMutation.isPending}
            onClick={() => favoriteMutation.mutate(product)}
          >
            {favoriteMutation.isPending ? 'Favoritando...' : 'Favoritar'}
          </button>
        </div>
      </article>
    </div>
  )
}
