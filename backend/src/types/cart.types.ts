export type CustomerCartItem = {
  productId: number
  quantity: number
}

export type CustomerCart = {
  userId: number
  items: CustomerCartItem[]
}

export type CustomerCartSummary = {
  customerId: number
  customerName: string
  totalItems: number
  totalValue: string
}

export type CustomerCartItemDetail = {
  productId: number
  code: string
  name: string
  version: string
  quantity: number
  unitValue: string
  lineTotal: string
}

export type CustomerCartDetails = CustomerCartSummary & {
  items: CustomerCartItemDetail[]
}
