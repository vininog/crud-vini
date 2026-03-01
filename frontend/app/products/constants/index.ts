import { AppLanguage } from "@/app/components/app-language";
import { productsEn } from "./products.en";
import { productsEs } from "./products.es";
import { productsPt } from "./products.pt";
import { ProductsConstants } from "./types";

const productsConstantsByLanguage: Record<AppLanguage, ProductsConstants> = {
  en: productsEn,
  pt: productsPt,
  es: productsEs,
};

export function getProductsConstants(language: AppLanguage) {
  return productsConstantsByLanguage[language];
}
