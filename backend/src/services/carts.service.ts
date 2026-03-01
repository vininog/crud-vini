import Decimal from "decimal.js"
import { HttpError } from "../errors/http-error"
import {
  findAllCustomerCarts,
  findCustomerCartByCustomerId,
} from "../repositories/carts.repository"
import { findProductById } from "../repositories/products.repository"
import { findUserById } from "../repositories/users.repository"
import { CustomerCart, CustomerCartDetails, CustomerCartSummary } from "../types/cart.types"
import { CartsLanguage, getCartsStrings } from "./carts/constants"
import { parseCustomerIdOrThrow } from "./carts/cart.validator"

function buildCartDetails(cart: CustomerCart, language: CartsLanguage): CustomerCartDetails {
  const strings = getCartsStrings(language)
  const user = findUserById(cart.userId)

  if (!user) {
    throw new HttpError(500, strings.invalidCartUserReference)
  }

  let totalItems = 0
  let totalValue = new Decimal(0)

  const items = cart.items.flatMap((item) => {
    const product = findProductById(item.productId)

    if (!product) {
      return []
    }

    const quantity = item.quantity
    const unitValue = new Decimal(product.value)
    const lineTotal = unitValue.mul(quantity)

    totalItems += quantity
    totalValue = totalValue.plus(lineTotal)

    return [{
      productId: product.id,
      code: product.code,
      name: product.name,
      version: product.version,
      quantity,
      unitValue: unitValue.toFixed(2),
      lineTotal: lineTotal.toFixed(2),
    }]
  })

  return {
    customerId: user.id,
    customerName: user.name,
    totalItems,
    totalValue: totalValue.toFixed(2),
    items,
  }
}

export function listCustomersWithCartService(language: CartsLanguage): CustomerCartSummary[] {
  const carts = findAllCustomerCarts()

  return carts.map((cart) => {
    const details = buildCartDetails(cart, language)

    return {
      customerId: details.customerId,
      customerName: details.customerName,
      totalItems: details.totalItems,
      totalValue: details.totalValue,
    }
  })
}

export function getCustomerCartDetailsService(customerId: string, language: CartsLanguage) {
  const strings = getCartsStrings(language)
  const parsedCustomerId = parseCustomerIdOrThrow(customerId, strings)
  const cart = findCustomerCartByCustomerId(parsedCustomerId)

  if (!cart) {
    throw new HttpError(404, strings.customerCartNotFound)
  }

  return buildCartDetails(cart, language)
}
