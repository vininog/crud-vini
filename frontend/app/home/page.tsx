"use client";

import { useAppLanguage } from "@/app/components/app-language";
import { getHomeConstants } from "./constants";

export default function HomePage() {
  const { language } = useAppLanguage();
  const constants = getHomeConstants(language);

  return (
    <section className="flex min-h-full items-center justify-center text-black">
      <h2 className="text-center text-2xl font-bold text-black md:text-3xl">
        {constants.homeWelcome}
      </h2>
    </section>
  );
}
