import { HttpError } from "../../errors/http-error"
import { CreateUserInput } from "../../types/user.types"
import { UsersBackendStrings } from "./constants/types"

type RawUserPayload = {
  name?: unknown
  age?: unknown
  cpf?: unknown
  email?: unknown
}

function validateCpf(cpf: string) {
  const digits = cpf.replace(/\D/g, "")

  if (digits.length !== 11) {
    return false
  }

  if (/^(\d)\1{10}$/.test(digits)) {
    return false
  }

  let sum = 0
  for (let index = 0; index < 9; index += 1) {
    sum += Number(digits[index]) * (10 - index)
  }

  let firstVerifier = (sum * 10) % 11
  if (firstVerifier === 10) {
    firstVerifier = 0
  }

  if (firstVerifier !== Number(digits[9])) {
    return false
  }

  sum = 0
  for (let index = 0; index < 10; index += 1) {
    sum += Number(digits[index]) * (11 - index)
  }

  let secondVerifier = (sum * 10) % 11
  if (secondVerifier === 10) {
    secondVerifier = 0
  }

  return secondVerifier === Number(digits[10])
}

function validateEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function parseUserIdOrThrow(id: string, strings: UsersBackendStrings) {
  const parsedId = Number(id)

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new HttpError(400, strings.invalidUserId)
  }

  return parsedId
}

export function validateUserPayloadOrThrow(payload: unknown, strings: UsersBackendStrings): CreateUserInput {
  const userPayload = payload as RawUserPayload

  if (typeof userPayload.name !== "string" || !userPayload.name.trim()) {
    throw new HttpError(400, strings.nameRequired)
  }

  const name = userPayload.name.trim()
  if (name.length < 3 || name.length > 100) {
    throw new HttpError(400, strings.nameLength)
  }

  if (typeof userPayload.age !== "number") {
    throw new HttpError(400, strings.ageRequired)
  }

  if (!Number.isInteger(userPayload.age) || userPayload.age < 0 || userPayload.age > 120) {
    throw new HttpError(400, strings.ageInvalid)
  }

  if (typeof userPayload.cpf !== "string" || !userPayload.cpf.trim()) {
    throw new HttpError(400, strings.cpfRequired)
  }

  const cpf = userPayload.cpf.trim()
  if (!validateCpf(cpf)) {
    throw new HttpError(400, strings.cpfInvalid)
  }

  if (typeof userPayload.email !== "string" || !userPayload.email.trim()) {
    throw new HttpError(400, strings.emailRequired)
  }

  const email = userPayload.email.trim()
  if (!validateEmail(email)) {
    throw new HttpError(400, strings.emailInvalid)
  }

  return {
    name,
    age: userPayload.age,
    cpf,
    email,
  }
}
