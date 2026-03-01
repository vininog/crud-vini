import { AppLanguage } from "@/app/components/app-language";
import { sidebarEn } from "./sidebar.en";
import { sidebarEs } from "./sidebar.es";
import { sidebarPt } from "./sidebar.pt";
import { SidebarConstants } from "./types";

const sidebarConstantsByLanguage: Record<AppLanguage, SidebarConstants> = {
  en: sidebarEn,
  pt: sidebarPt,
  es: sidebarEs,
};

export function getSidebarConstants(language: AppLanguage) {
  return sidebarConstantsByLanguage[language];
}
