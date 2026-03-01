"use client";

import { useAppLanguage } from "@/app/components/app-language";
import { ProductPayload } from "@/types/product";
import { FormEvent, useMemo, useState } from "react";
import { getProductsConstants } from "../constants";

type ProductFormProps = {
  initialValues?: ProductPayload;
  onSubmit: (payload: ProductPayload) => Promise<void>;
  submitLabel: string;
};

const defaultValues: ProductPayload = {
  code: "",
  name: "",
  description: "",
  version: "",
  value: "",
};

function hasValidMoneyScale(rawValue: string) {
  return /^\d+(\.\d{1,2})?$/.test(rawValue);
}

export default function ProductForm({ initialValues, onSubmit, submitLabel }: ProductFormProps) {
  const { language } = useAppLanguage();
  const strings = getProductsConstants(language);
  const values = useMemo(() => initialValues ?? defaultValues, [initialValues]);

  const [code, setCode] = useState(values.code);
  const [name, setName] = useState(values.name);
  const [description, setDescription] = useState(values.description);
  const [version, setVersion] = useState(values.version);
  const [value, setValue] = useState(values.value);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const normalizedCode = code.trim();
    const normalizedName = name.trim();
    const normalizedDescription = description.trim();
    const normalizedVersion = version.trim();
    const normalizedValue = value.trim();
    const parsedValue = Number(normalizedValue);

    if (!normalizedCode) {
      setErrorMessage(strings.formValidationCodeRequired);
      return;
    }

    if (normalizedCode.length < 2 || normalizedCode.length > 30) {
      setErrorMessage(strings.formValidationCodeLength);
      return;
    }

    if (!normalizedName) {
      setErrorMessage(strings.formValidationNameRequired);
      return;
    }

    if (normalizedName.length < 3 || normalizedName.length > 120) {
      setErrorMessage(strings.formValidationNameLength);
      return;
    }

    if (!normalizedDescription) {
      setErrorMessage(strings.formValidationDescriptionRequired);
      return;
    }

    if (normalizedDescription.length < 3 || normalizedDescription.length > 255) {
      setErrorMessage(strings.formValidationDescriptionLength);
      return;
    }

    if (!normalizedVersion) {
      setErrorMessage(strings.formValidationVersionRequired);
      return;
    }

    if (normalizedVersion.length < 1 || normalizedVersion.length > 30) {
      setErrorMessage(strings.formValidationVersionLength);
      return;
    }

    if (!normalizedValue) {
      setErrorMessage(strings.formValidationValueRequired);
      return;
    }

    if (!hasValidMoneyScale(normalizedValue)) {
      setErrorMessage(strings.formValidationValueScale);
      return;
    }

    if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
      setErrorMessage(strings.formValidationValueInvalid);
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({
        code: normalizedCode,
        name: normalizedName,
        description: normalizedDescription,
        version: normalizedVersion,
        value: parsedValue.toFixed(2),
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
        {strings.formCodeLabel}
        <input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          className="rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          type="text"
          placeholder={strings.formCodePlaceholder}
        />
      </label>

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
        {strings.formDescriptionLabel}
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="min-h-24 rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          placeholder={strings.formDescriptionPlaceholder}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-black">
        {strings.formVersionLabel}
        <input
          value={version}
          onChange={(event) => setVersion(event.target.value)}
          className="rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          type="text"
          placeholder={strings.formVersionPlaceholder}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-black">
        {strings.formValueLabel}
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="rounded-md border border-black/15 bg-white px-3 py-2 outline-none focus:border-black"
          type="text"
          inputMode="decimal"
          placeholder={strings.formValuePlaceholder}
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
