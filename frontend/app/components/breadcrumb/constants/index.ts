import { AppLanguage } from "@/app/components/app-language";
import { breadcrumbEn } from "./breadcrumb.en";
import { breadcrumbEs } from "./breadcrumb.es";
import { breadcrumbPt } from "./breadcrumb.pt";
import { BreadcrumbConstants } from "./types";

const breadcrumbConstantsByLanguage: Record<AppLanguage, BreadcrumbConstants> = {
  en: breadcrumbEn,
  pt: breadcrumbPt,
  es: breadcrumbEs,
};

export function getBreadcrumbConstants(language: AppLanguage) {
  return breadcrumbConstantsByLanguage[language];
}
