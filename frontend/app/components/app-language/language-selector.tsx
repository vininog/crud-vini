"use client";

import { AppLanguage } from "./constants/types";
import { useAppLanguage } from "./provider";

type LanguageSelectorProps = {
  label: string;
};

export default function LanguageSelector({ label }: LanguageSelectorProps) {
  const { language, setLanguage } = useAppLanguage();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="app-language" className="text-sm font-semibold text-black">
        {label}
      </label>
      <select
        id="app-language"
        value={language}
        onChange={(event) => setLanguage(event.target.value as AppLanguage)}
        className="rounded-md border border-black/15 bg-white px-2 py-1 text-sm font-medium text-black outline-none"
      >
        <option value="en">English</option>
        <option value="pt">Português</option>
        <option value="es">Español</option>
      </select>
    </div>
  );
}
