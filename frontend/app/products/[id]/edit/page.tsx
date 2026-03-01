"use client";

import { useAppLanguage } from "@/app/components/app-language";
import ProductForm from "@/app/products/components/product-form";
import { getProductsConstants } from "@/app/products/constants";
import { getProductById, updateProduct } from "@/lib/products-api";
import { Product, ProductPayload } from "@/types/product";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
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

  async function handleUpdate(payload: ProductPayload) {
    await updateProduct(productId, payload, language);
    router.push("/products");
  }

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
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">{strings.editProductTitle} #{product.id}</h2>
        <Link href="/products" className="text-sm font-semibold text-black underline">
          {strings.backToList}
        </Link>
      </div>

      <ProductForm
        submitLabel={strings.saveChangesButton}
        initialValues={{
          code: product.code,
          name: product.name,
          description: product.description,
          version: product.version,
          value: product.value,
        }}
        onSubmit={handleUpdate}
      />
    </section>
  );
}
