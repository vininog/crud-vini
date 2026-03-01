import { CustomerCart } from "../types/cart.types"

const customersCarts: CustomerCart[] = [
  {
    userId: 1,
    items: [
      { productId: 1, quantity: 2 },
      { productId: 7, quantity: 1 },
      { productId: 10, quantity: 1 },
    ],
  },
  {
    userId: 2,
    items: [
      { productId: 3, quantity: 3 },
      { productId: 8, quantity: 2 },
    ],
  },
  {
    userId: 3,
    items: [
      { productId: 2, quantity: 1 },
      { productId: 6, quantity: 1 },
      { productId: 9, quantity: 2 },
      { productId: 11, quantity: 4 },
    ],
  },
  {
    userId: 4,
    items: [
      { productId: 4, quantity: 2 },
      { productId: 5, quantity: 2 },
    ],
  },
  {
    userId: 5,
    items: [
      { productId: 6, quantity: 1 },
      { productId: 8, quantity: 1 },
    ],
  },
]

export function findAllCustomerCarts() {
  return customersCarts
}

export function findCustomerCartByCustomerId(customerId: number) {
  return customersCarts.find((cart) => cart.userId === customerId)
}

export function removeCartByUserId(userId: number) {
  const cartIndex = customersCarts.findIndex((cart) => cart.userId === userId)

  if (cartIndex === -1) {
    return false
  }

  customersCarts.splice(cartIndex, 1)

  return true
}

export function removeProductFromAllCarts(productId: number) {
  customersCarts.forEach((cart) => {
    cart.items = cart.items.filter((item) => item.productId !== productId)
  })
}
