import { Product } from '@/app/types/products'
import { productsApi } from '@/app/services/api'

export async function getProducts(): Promise<Product[]> {
  const response = await productsApi.get<Product[]>('/produto')
  return response.data
}

export async function getProduct(product: string): Promise<Product> {
  const response = await productsApi.get<Product>(
    `/produto/${encodeURIComponent(product)}`,
  )
  return response.data
}

