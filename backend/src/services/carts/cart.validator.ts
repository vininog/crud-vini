import { HttpError } from "../../errors/http-error"
import { CartsBackendStrings } from "./constants/types"

export function parseCustomerIdOrThrow(id: string, strings: CartsBackendStrings) {
  const parsedId = Number(id)

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new HttpError(400, strings.invalidCustomerId)
  }

  return parsedId
}
