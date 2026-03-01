"use client";

import { getUserById } from "@/lib/users-api";
import { User } from "@/types/user";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useAppLanguage } from "@/app/components/app-language";
import { getUsersConstants } from "../constants";

export default function ViewUserPage() {
  const params = useParams<{ id: string }>();
  const userId = useMemo(() => Number(params.id), [params.id]);
  const { language } = useAppLanguage();
  const strings = getUsersConstants(language);

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadUser() {
      try {
        setIsLoading(true);
        const data = await getUserById(userId, language);
        setUser(data);
      } catch (error) {
        const message = error instanceof Error ? error.message : strings.usersLoadError;
        setErrorMessage(message);
      } finally {
        setIsLoading(false);
      }
    }

    if (Number.isNaN(userId)) {
      setIsLoading(false);
      setErrorMessage(strings.invalidUserId);
      return;
    }

    void loadUser();
  }, [userId, language, strings.invalidUserId, strings.usersLoadError]);

  if (isLoading) {
    return <p className="text-sm font-medium text-black">{strings.loadingUser}</p>;
  }

  if (!user || errorMessage) {
    return (
      <section className="flex flex-col gap-4">
        <p className="text-sm font-medium text-red-700">{errorMessage || strings.userNotFound}</p>
        <Link href="/users" className="text-sm font-semibold text-black underline">
          {strings.backToList}
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-black">{strings.userDetailsTitle}</h2>

      <div className="grid grid-cols-1 gap-3 text-sm text-black">
        <p>
          <span className="font-semibold">{strings.id}:</span> {user.id}
        </p>
        <p>
          <span className="font-semibold">{strings.name}:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold">{strings.age}:</span> {user.age}
        </p>
        <p>
          <span className="font-semibold">{strings.cpf}:</span> {user.cpf}
        </p>
        <p>
          <span className="font-semibold">{strings.email}:</span> {user.email}
        </p>
      </div>

      <div className="flex gap-2">
        <Link href={`/users/${user.id}/edit`} className="rounded-md bg-[#f0c609] px-3 py-2 text-sm font-semibold text-black">
          {strings.editUserButton}
        </Link>
        <Link href="/users" className="rounded-md border border-black/15 px-3 py-2 text-sm font-semibold text-black">
          {strings.backToList}
        </Link>
      </div>
    </section>
  );
}
