'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import CartSummary from '@/app/components/CartSummary/CartSummary'
import ProductList from '@/app/components/ProductList/ProductList'
import { getProducts } from '@/app/services/products'
import { Product } from '@/app/types/products'

export default function ProductsPage() {
  const [totalItems, setTotalItems] = useState<number>(0)
  const [totalValue, setTotalValue] = useState<number>(0)
  const {
    data: products = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  const addToCart = (product: Product): void => {
    setTotalItems((currentTotal) => currentTotal + 1)
    setTotalValue((currentTotal) => currentTotal + Number(product.preco))
  }

  return (
    <div className='container p-4 p-md-5'>
      <CartSummary totalItems={totalItems} totalValue={totalValue} />
      {isPending && (
        <div className='alert alert-info' role='status'>
          Carregando produtos...
        </div>
      )}
      {isError && (
        <div className='alert alert-danger' role='alert'>
          <p>Não foi possível carregar os produtos.</p>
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
        <ProductList products={products} addToCart={addToCart} />
      )}
    </div>
  )
}
