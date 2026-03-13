export type ShoppingItem = {
  key: string
  name: string
  category: string
  subCategory: string
  quantity: number
  price: number
  date: string
}

export type NewShoppingItem = Omit<ShoppingItem, 'key'>
