import { cartsEnStrings } from "./en"
import { cartsEsStrings } from "./es"
import { cartsPtStrings } from "./pt"
import { CartsBackendStrings, CartsLanguage } from "./types"

const cartsStringsByLanguage: Record<CartsLanguage, CartsBackendStrings> = {
  en: cartsEnStrings,
  pt: cartsPtStrings,
  es: cartsEsStrings,
}

export function resolveCartsLanguage(value: unknown): CartsLanguage {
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

export function getCartsStrings(language: CartsLanguage) {
  return cartsStringsByLanguage[language]
}

export type { CartsLanguage }
