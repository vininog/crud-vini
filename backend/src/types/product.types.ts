export type Product = {
  id: number
  code: string
  name: string
  description: string
  version: string
  value: string
}

export type CreateProductInput = Omit<Product, "id">
