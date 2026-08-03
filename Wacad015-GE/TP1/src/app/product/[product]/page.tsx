'use client'

import Image from 'next/image'
import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { getProduct } from '@/app/services/products'

export default function ProductDetailPage() {
  const params = useParams<{ product: string }>()
  const productParam = Array.isArray(params.product)
    ? params.product[0]
    : params.product
  const {
    data: product,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['product', productParam],
    queryFn: () => getProduct(productParam),
    enabled: Boolean(productParam),
  })

  return (
    <div className='container p-4 p-md-5'>
      <div className='card mb-4'>
        <div className='card-body'>
          <h1 className='h5 mb-4 fw-light'>Detalhes do produto</h1>
          {isPending && <h2 className='h5 fw-bold'>Carregando...</h2>}
          {isError && (
            <div className='alert alert-danger' role='alert'>
              <p>Não foi possível carregar os detalhes do produto.</p>
              <button
                className='btn btn-outline-danger'
                type='button'
                onClick={() => void refetch()}
              >
                Tentar novamente
              </button>
            </div>
          )}
          {product && (
            <>
              <h2 className='h5 mb-4 fw-bold'>{product.nome}</h2>
              <div className='row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 mb-3'>
                {product.fotos.map((photo) => (
                  <div className='col' key={photo.src}>
                    <Image
                      className='product-detail-image rounded'
                      src={photo.src}
                      alt={photo.titulo}
                      width={500}
                      height={360}
                    />
                  </div>
                ))}
              </div>
              <p className='card-text fw-medium'>
                Valor: R${Number(product.preco).toFixed(2)}
              </p>
              <p className='card-text fw-medium'>
                Descrição: {product.descricao}
              </p>
              <p className='card-text fw-medium mb-0'>
                Anunciado por: {product.usuario_id}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

