import { useQuery } from '@tanstack/react-query'
import mockDataUrl from '../../../utils/mock-data.json?url'
import type { ShoppingItem } from '../types'

type MockItem = {
  name: string
  category: string
  subcategory: string
  qty: number
  price: number
  date: string
}

function toShoppingItems(mockItems: MockItem[]): ShoppingItem[] {
  return mockItems.map((item, index) => ({
    key: `${item.name}-${index}`,
    name: item.name,
    category: item.category,
    subCategory: item.subcategory,
    quantity: item.qty,
    price: item.price,
    date: item.date,
  }))
}

async function fetchShoppingItems(): Promise<ShoppingItem[]> {
  const response = await fetch(mockDataUrl)
  if (!response.ok) {
    throw new Error('Failed to load shopping items')
  }

  const data = (await response.json()) as MockItem[]
  return toShoppingItems(data)
}

export function useShoppingItems() {
  const query = useQuery({
    queryKey: ['shopping-items'],
    queryFn: fetchShoppingItems,
  })

  return {
    items: query.data ?? [],
    loading: query.isLoading,
  }
}
