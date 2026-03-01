import { AppLanguage } from "@/app/components/app-language";
import { homeEn } from "./home.en";
import { homeEs } from "./home.es";
import { homePt } from "./home.pt";
import { HomeConstants } from "./types";

const homeConstantsByLanguage: Record<AppLanguage, HomeConstants> = {
  en: homeEn,
  pt: homePt,
  es: homeEs,
};

export function getHomeConstants(language: AppLanguage) {
  return homeConstantsByLanguage[language];
}
