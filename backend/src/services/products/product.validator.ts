import Decimal from "decimal.js"
import { HttpError } from "../../errors/http-error"
import { CreateProductInput } from "../../types/product.types"
import { ProductsBackendStrings } from "./constants/types"

type RawProductPayload = {
  code?: unknown
  name?: unknown
  description?: unknown
  version?: unknown
  value?: unknown
}

function parseValue(value: unknown, strings: ProductsBackendStrings) {
  if ((typeof value !== "string" && typeof value !== "number") || value === "") {
    throw new HttpError(400, strings.valueRequired)
  }

  let decimalValue: Decimal

  try {
    decimalValue = new Decimal(value)
  } catch {
    throw new HttpError(400, strings.valueInvalid)
  }

  if (!decimalValue.isFinite() || decimalValue.lte(0)) {
    throw new HttpError(400, strings.valueInvalid)
  }

  if (decimalValue.decimalPlaces() > 2) {
    throw new HttpError(400, strings.valueScale)
  }

  return decimalValue.toFixed(2)
}

export function parseProductIdOrThrow(id: string, strings: ProductsBackendStrings) {
  const parsedId = Number(id)

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new HttpError(400, strings.invalidProductId)
  }

  return parsedId
}

export function validateProductPayloadOrThrow(
  payload: unknown,
  strings: ProductsBackendStrings,
): CreateProductInput {
  const productPayload = payload as RawProductPayload

  if (typeof productPayload.code !== "string" || !productPayload.code.trim()) {
    throw new HttpError(400, strings.codeRequired)
  }

  const code = productPayload.code.trim()
  if (code.length < 2 || code.length > 30) {
    throw new HttpError(400, strings.codeLength)
  }

  if (typeof productPayload.name !== "string" || !productPayload.name.trim()) {
    throw new HttpError(400, strings.nameRequired)
  }

  const name = productPayload.name.trim()
  if (name.length < 3 || name.length > 120) {
    throw new HttpError(400, strings.nameLength)
  }

  if (typeof productPayload.description !== "string" || !productPayload.description.trim()) {
    throw new HttpError(400, strings.descriptionRequired)
  }

  const description = productPayload.description.trim()
  if (description.length < 3 || description.length > 255) {
    throw new HttpError(400, strings.descriptionLength)
  }

  if (typeof productPayload.version !== "string" || !productPayload.version.trim()) {
    throw new HttpError(400, strings.versionRequired)
  }

  const version = productPayload.version.trim()
  if (version.length < 1 || version.length > 30) {
    throw new HttpError(400, strings.versionLength)
  }

  return {
    code,
    name,
    description,
    version,
    value: parseValue(productPayload.value, strings),
  }
}
