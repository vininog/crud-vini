"use client";

import UserForm from "@/app/users/components/user-form";
import { useAppLanguage } from "@/app/components/app-language";
import { createUser } from "@/lib/users-api";
import { UserPayload } from "@/types/user";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getUsersConstants } from "../constants";

export default function CreateUserPage() {
  const router = useRouter();
  const { language } = useAppLanguage();
  const strings = getUsersConstants(language);

  async function handleCreate(payload: UserPayload) {
    await createUser(payload, language);
    router.push("/users");
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">{strings.createUserTitle}</h2>
        <Link href="/users" className="text-sm font-semibold text-black underline">
          {strings.backToList}
        </Link>
      </div>

      <UserForm submitLabel={strings.createUserButton} onSubmit={handleCreate} />
    </section>
  );
}
