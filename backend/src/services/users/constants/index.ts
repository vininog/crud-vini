import { usersEnStrings } from "./en"
import { usersEsStrings } from "./es"
import { usersPtStrings } from "./pt"
import { UsersBackendStrings, UsersLanguage } from "./types"

const usersStringsByLanguage: Record<UsersLanguage, UsersBackendStrings> = {
  en: usersEnStrings,
  pt: usersPtStrings,
  es: usersEsStrings,
}

export function resolveUsersLanguage(value: unknown): UsersLanguage {
  if (value === "pt" || value === "es" || value === "en") {
    return value
  }

  if (Array.isArray(value)) {
    const first = value[0]
    if (first === "pt" || first === "es" || first === "en") {
      return first
    }
  }

  return "en"
}

export function getUsersStrings(language: UsersLanguage) {
  return usersStringsByLanguage[language]
}

export type { UsersLanguage }
