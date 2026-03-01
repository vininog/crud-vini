import { AppLanguage } from "@/app/components/app-language";
import { usersEn } from "./users.en";
import { usersEs } from "./users.es";
import { usersPt } from "./users.pt";
import { UsersConstants } from "./types";

const usersConstantsByLanguage: Record<AppLanguage, UsersConstants> = {
  en: usersEn,
  pt: usersPt,
  es: usersEs,
};

export function getUsersConstants(language: AppLanguage) {
  return usersConstantsByLanguage[language];
}
