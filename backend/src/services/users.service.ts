import { HttpError } from "../errors/http-error"
import {
  createUser,
  findAllUsers,
  findUserById,
  removeUser,
  updateUser,
} from "../repositories/users.repository"
import { removeCartByUserId } from "../repositories/carts.repository"
import { getUsersStrings, UsersLanguage } from "./users/constants"
import { parseUserIdOrThrow, validateUserPayloadOrThrow } from "./users/user.validator"

export function listUsersService() {
  return findAllUsers()
}

export function getUserByIdService(id: string, language: UsersLanguage) {
  const strings = getUsersStrings(language)
  const parsedId = parseUserIdOrThrow(id, strings)
  const user = findUserById(parsedId)

  if (!user) {
    throw new HttpError(404, strings.userNotFound)
  }

  return user
}

export function createUserService(payload: unknown, language: UsersLanguage) {
  const strings = getUsersStrings(language)
  const validatedPayload = validateUserPayloadOrThrow(payload, strings)

  return createUser(validatedPayload)
}

export function updateUserService(id: string, payload: unknown, language: UsersLanguage) {
  const strings = getUsersStrings(language)
  const parsedId = parseUserIdOrThrow(id, strings)
  const validatedPayload = validateUserPayloadOrThrow(payload, strings)

  const updatedUser = updateUser(parsedId, validatedPayload)

  if (!updatedUser) {
    throw new HttpError(404, strings.userNotFound)
  }

  return updatedUser
}

export function deleteUserService(id: string, language: UsersLanguage) {
  const strings = getUsersStrings(language)
  const parsedId = parseUserIdOrThrow(id, strings)
  const removed = removeUser(parsedId)

  if (!removed) {
    throw new HttpError(404, strings.userNotFound)
  }

  removeCartByUserId(parsedId)
}
