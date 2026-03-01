"use client";

import UserForm from "@/app/users/components/user-form";
import { useAppLanguage } from "@/app/components/app-language";
import { getUserById, updateUser } from "@/lib/users-api";
import { User, UserPayload } from "@/types/user";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getUsersConstants } from "../../constants";

export default function EditUserPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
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

  async function handleUpdate(payload: UserPayload) {
    await updateUser(userId, payload, language);
    router.push("/users");
  }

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
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">{strings.editUserTitle} #{user.id}</h2>
        <Link href="/users" className="text-sm font-semibold text-black underline">
          {strings.backToList}
        </Link>
      </div>

      <UserForm
        submitLabel={strings.saveChangesButton}
        initialValues={{
          name: user.name,
          age: user.age,
          cpf: user.cpf,
          email: user.email,
        }}
        onSubmit={handleUpdate}
      />
    </section>
  );
}
