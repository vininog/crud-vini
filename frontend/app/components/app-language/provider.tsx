"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { AppLanguage } from "./constants/types";

type AppLanguageContextValue = {
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
};

const APP_LANGUAGE_STORAGE_KEY = "app_language";
const LEGACY_USERS_LANGUAGE_STORAGE_KEY = "users_language";
const APP_LANGUAGE_EVENT = "app-language-change";

const AppLanguageContext = createContext<AppLanguageContextValue | null>(null);

type AppLanguageProviderProps = {
  children: React.ReactNode;
};

function readLanguageSnapshot(): AppLanguage {
  if (typeof window === "undefined") {
    return "en";
  }

  const stored = window.localStorage.getItem(APP_LANGUAGE_STORAGE_KEY);
  if (stored === "pt" || stored === "es" || stored === "en") {
    return stored;
  }

  const legacyStored = window.localStorage.getItem(LEGACY_USERS_LANGUAGE_STORAGE_KEY);
  if (legacyStored === "pt" || legacyStored === "es" || legacyStored === "en") {
    return legacyStored;
  }

  return "en";
}

function subscribeLanguageChanges(onStoreChange: () => void) {
  const onStorageChange = (event: StorageEvent) => {
    if (!event.key || event.key === APP_LANGUAGE_STORAGE_KEY || event.key === LEGACY_USERS_LANGUAGE_STORAGE_KEY) {
      onStoreChange();
    }
  };

  const onAppLanguageChange = () => {
    onStoreChange();
  };

  window.addEventListener("storage", onStorageChange);
  window.addEventListener(APP_LANGUAGE_EVENT, onAppLanguageChange);

  return () => {
    window.removeEventListener("storage", onStorageChange);
    window.removeEventListener(APP_LANGUAGE_EVENT, onAppLanguageChange);
  };
}

export default function AppLanguageProvider({ children }: AppLanguageProviderProps) {
  const language = useSyncExternalStore<AppLanguage>(
    subscribeLanguageChanges,
    readLanguageSnapshot,
    () => "en",
  );

  function handleSetLanguage(nextLanguage: AppLanguage) {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(APP_LANGUAGE_STORAGE_KEY, nextLanguage);
    window.localStorage.setItem(LEGACY_USERS_LANGUAGE_STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(APP_LANGUAGE_EVENT));
  }

  const value = useMemo(
    () => ({
      language,
      setLanguage: handleSetLanguage,
    }),
    [language],
  );

  return <AppLanguageContext.Provider value={value}>{children}</AppLanguageContext.Provider>;
}

export function useAppLanguage() {
  const context = useContext(AppLanguageContext);

  if (!context) {
    throw new Error("useAppLanguage must be used inside AppLanguageProvider");
  }

  return context;
}
