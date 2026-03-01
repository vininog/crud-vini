import { UsersBackendStrings } from "./types"

export const usersEnStrings: UsersBackendStrings = {
  internalServerError: "Internal server error",
  invalidUserId: "Invalid user id",
  userNotFound: "User not found",
  nameRequired: "Name is required",
  nameLength: "Name must have between 3 and 100 characters",
  ageRequired: "Age is required",
  ageInvalid: "Age must be an integer between 0 and 120",
  cpfRequired: "CPF is required",
  cpfInvalid: "CPF is invalid",
  emailRequired: "Email is required",
  emailInvalid: "Email is invalid",
}
