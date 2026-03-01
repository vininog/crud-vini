import { HttpError } from "../errors/http-error"
import {
  createProduct,
  findAllProducts,
  findProductById,
  removeProduct,
  updateProduct,
} from "../repositories/products.repository"
import { removeProductFromAllCarts } from "../repositories/carts.repository"
import { getProductsStrings, ProductsLanguage } from "./products/constants"
import { parseProductIdOrThrow, validateProductPayloadOrThrow } from "./products/product.validator"

export function listProductsService() {
  return findAllProducts()
}

export function getProductByIdService(id: string, language: ProductsLanguage) {
  const strings = getProductsStrings(language)
  const parsedId = parseProductIdOrThrow(id, strings)
  const product = findProductById(parsedId)

  if (!product) {
    throw new HttpError(404, strings.productNotFound)
  }

  return product
}

export function createProductService(payload: unknown, language: ProductsLanguage) {
  const strings = getProductsStrings(language)
  const validatedPayload = validateProductPayloadOrThrow(payload, strings)

  return createProduct(validatedPayload)
}

export function updateProductService(id: string, payload: unknown, language: ProductsLanguage) {
  const strings = getProductsStrings(language)
  const parsedId = parseProductIdOrThrow(id, strings)
  const validatedPayload = validateProductPayloadOrThrow(payload, strings)

  const updatedProduct = updateProduct(parsedId, validatedPayload)

  if (!updatedProduct) {
    throw new HttpError(404, strings.productNotFound)
  }

  return updatedProduct
}

export function deleteProductService(id: string, language: ProductsLanguage) {
  const strings = getProductsStrings(language)
  const parsedId = parseProductIdOrThrow(id, strings)
  const removed = removeProduct(parsedId)

  if (!removed) {
    throw new HttpError(404, strings.productNotFound)
  }

  removeProductFromAllCarts(parsedId)
}
