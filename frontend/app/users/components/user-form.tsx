"use client";

import { useAppLanguage } from "@/app/components/app-language";
import { UserPayload } from "@/types/user";
import { FormEvent, useMemo, useState } from "react";
import { getUsersConstants } from "../constants";

type UserFormProps = {
  initialValues?: UserPayload;
  onSubmit: (payload: UserPayload) => Promise<void>;
  submitLabel: string;
};

const defaultValues: UserPayload = {
  name: "",
  age: 0,
  cpf: "",
  email: "",
};

function validateCpf(cpf: string) {
  const digits = cpf.replace(/\D/g, "");

  if (digits.length !== 11) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(digits)) {
    return false;
  }

  let sum = 0;
  for (let index = 0; index < 9; index += 1) {
    sum += Number(digits[index]) * (10 - index);
  }

  let firstVerifier = (sum * 10) % 11;
  if (firstVerifier === 10) {
    firstVerifier = 0;
  }

  if (firstVerifier !== Number(digits[9])) {
    return false;
  }

  sum = 0;
  for (let index = 0; index < 10; index += 1) {
    sum += Number(digits[index]) * (11 - index);
  }

  let secondVerifier = (sum * 10) % 11;
  if (secondVerifier === 10) {
    secondVerifier = 0;
  }

  return secondVerifier === Number(digits[10]);
}

function validateEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export default function UserForm({ initialValues, onSubmit, submitLabel }: UserFormProps) {
  const { language } = useAppLanguage();
  const strings = getUsersConstants(language);
  const values = useMemo(() => initialValues ?? defaultValues, [initialValues]);

  const [name, setName] = useState(values.name);
  const [age, setAge] = useState(String(values.age || ""));
  const [cpf, setCpf] = useState(values.cpf);
  const [email, setEmail] = useState(values.email);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const normalizedName = name.trim();
    const normalizedCpf = cpf.trim();
    const normalizedEmail = email.trim();
    const parsedAge = Number(age);

    if (!normalizedName) {
      setErrorMessage(strings.formValidationNameRequired);
      return;
    }

    if (normalizedName.length < 3 || normalizedName.length > 100) {
      setErrorMessage(strings.formValidationNameLength);
      return;
    }

    if (!age.trim()) {
      setErrorMessage(strings.formValidationAgeRequired);
      return;
    }

    if (!Number.isInteger(parsedAge) || parsedAge < 0 || parsedAge > 120) {
      setErrorMessage(strings.formValidationAgeRange);
      return;
    }

    if (!normalizedCpf) {
      setErrorMessage(strings.formValidationCpfRequired);
      return;
    }

    if (!validateCpf(normalizedCpf)) {
      setErrorMessage(strings.formValidationCpfInvalid);
      return;
    }

    if (!normalizedEmail) {
      setErrorMessage(strings.formValidationEmailRequired);
      return;
    }

    if (!validateEmail(normalizedEmail)) {
      setErrorMessage(strings.formValidationEmailInvalid);
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({
        name: normalizedName,
        age: parsedAge,
        cpf: normalizedCpf,
        email: normalizedEmail,
      });
    } catch {
      setErrorMessage(strings.formSaveError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-xl bg-white p-6 shadow-sm">
      <label className="flex flex-col gap-1 text-sm font-medium text-black">
        {strings.formNameLabel}
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          type="text"
          placeholder={strings.formNamePlaceholder}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-black">
        {strings.formAgeLabel}
        <input
          value={age}
          onChange={(event) => setAge(event.target.value)}
          className="rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          type="number"
          min={0}
          step={1}
          placeholder={strings.formAgePlaceholder}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-black">
        {strings.formCpfLabel}
        <input
          value={cpf}
          onChange={(event) => setCpf(event.target.value)}
          className="rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          type="text"
          placeholder={strings.formCpfPlaceholder}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-black">
        {strings.formEmailLabel}
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          type="email"
          placeholder={strings.formEmailPlaceholder}
        />
      </label>

      {errorMessage ? <p className="text-sm font-medium text-red-700">{errorMessage}</p> : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-[#f0c609] px-4 py-2 text-sm font-semibold text-black disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? strings.saving : submitLabel}
      </button>
    </form>
  );
}
