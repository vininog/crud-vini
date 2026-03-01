import { AppLanguage } from "@/app/components/app-language";
import { cartsEn } from "./carts.en";
import { cartsEs } from "./carts.es";
import { cartsPt } from "./carts.pt";
import { CartsConstants } from "./types";

const cartsConstantsByLanguage: Record<AppLanguage, CartsConstants> = {
  en: cartsEn,
  pt: cartsPt,
  es: cartsEs,
};

export function getCartsConstants(language: AppLanguage) {
  return cartsConstantsByLanguage[language];
}
