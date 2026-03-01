"use client";

import { useAppLanguage } from "@/app/components/app-language";
import { getProductsConstants } from "@/app/products/constants";
import { getProductById } from "@/lib/products-api";
import { Product } from "@/types/product";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

function formatCurrency(value: string, language: "en" | "pt" | "es") {
  const localeByLanguage = {
    en: "en-US",
    pt: "pt-BR",
    es: "es-ES",
  } as const;

  return new Intl.NumberFormat(localeByLanguage[language], {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value));
}

export default function ViewProductPage() {
  const params = useParams<{ id: string }>();
  const productId = useMemo(() => Number(params.id), [params.id]);
  const { language } = useAppLanguage();
  const strings = getProductsConstants(language);

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        setIsLoading(true);
        const data = await getProductById(productId, language);
        setProduct(data);
      } catch (error) {
        const message = error instanceof Error ? error.message : strings.productsLoadError;
        setErrorMessage(message);
      } finally {
        setIsLoading(false);
      }
    }

    if (Number.isNaN(productId)) {
      setIsLoading(false);
      setErrorMessage(strings.invalidProductId);
      return;
    }

    void loadProduct();
  }, [productId, language, strings.invalidProductId, strings.productsLoadError]);

  if (isLoading) {
    return <p className="text-sm font-medium text-black">{strings.loadingProduct}</p>;
  }

  if (!product || errorMessage) {
    return (
      <section className="flex flex-col gap-4">
        <p className="text-sm font-medium text-red-700">{errorMessage || strings.productNotFound}</p>
        <Link href="/products" className="text-sm font-semibold text-black underline">
          {strings.backToList}
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-black">{strings.productDetailsTitle}</h2>

      <div className="grid grid-cols-1 gap-3 text-sm text-black">
        <p>
          <span className="font-semibold">{strings.id}:</span> {product.id}
        </p>
        <p>
          <span className="font-semibold">{strings.code}:</span> {product.code}
        </p>
        <p>
          <span className="font-semibold">{strings.name}:</span> {product.name}
        </p>
        <p>
          <span className="font-semibold">{strings.description}:</span> {product.description}
        </p>
        <p>
          <span className="font-semibold">{strings.version}:</span> {product.version}
        </p>
        <p>
          <span className="font-semibold">{strings.value}:</span> {formatCurrency(product.value, language)}
        </p>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/products/${product.id}/edit`}
          className="rounded-md bg-[#f0c609] px-3 py-2 text-sm font-semibold text-black"
        >
          {strings.editProductButton}
        </Link>
        <Link
          href="/products"
          className="rounded-md border border-black/15 px-3 py-2 text-sm font-semibold text-black"
        >
          {strings.backToList}
        </Link>
      </div>
    </section>
  );
}
