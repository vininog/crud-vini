import { productsEnStrings } from "./en"
import { productsEsStrings } from "./es"
import { productsPtStrings } from "./pt"
import { ProductsBackendStrings, ProductsLanguage } from "./types"

const productsStringsByLanguage: Record<ProductsLanguage, ProductsBackendStrings> = {
  en: productsEnStrings,
  pt: productsPtStrings,
  es: productsEsStrings,
}

export function resolveProductsLanguage(value: unknown): ProductsLanguage {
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

export function getProductsStrings(language: ProductsLanguage) {
  return productsStringsByLanguage[language]
}

export type { ProductsLanguage }
