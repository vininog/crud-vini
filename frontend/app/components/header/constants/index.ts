import { AppLanguage } from "@/app/components/app-language";
import { headerEn } from "./header.en";
import { headerEs } from "./header.es";
import { headerPt } from "./header.pt";
import { HeaderConstants } from "./types";

const headerConstantsByLanguage: Record<AppLanguage, HeaderConstants> = {
  en: headerEn,
  pt: headerPt,
  es: headerEs,
};

export function getHeaderConstants(language: AppLanguage) {
  return headerConstantsByLanguage[language];
}
