"use client";

import { LanguageSelector, useAppLanguage } from "@/app/components/app-language";
import { getHeaderConstants } from "./constants";

export default function Header() {
  const { language } = useAppLanguage();
  const constants = getHeaderConstants(language);

  return (
    <header className="fixed top-0 left-0 right-0 z-20 h-16 border-b border-black/15 bg-[#f0c609] px-4 md:px-6">
      <div className="relative mx-auto h-full max-w-[1400px]">
        <h1 className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold text-black md:text-3xl">
          {constants.appTitle}
        </h1>

        <div className="absolute right-0 top-1/2 -translate-y-1/2">
          <LanguageSelector label={constants.languageLabel} />
        </div>
      </div>
    </header>
  );
}
