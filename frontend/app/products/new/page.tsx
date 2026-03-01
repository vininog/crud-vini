"use client";

import { useAppLanguage } from "@/app/components/app-language";
import ProductForm from "@/app/products/components/product-form";
import { getProductsConstants } from "@/app/products/constants";
import { createProduct } from "@/lib/products-api";
import { ProductPayload } from "@/types/product";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateProductPage() {
  const router = useRouter();
  const { language } = useAppLanguage();
  const strings = getProductsConstants(language);

  async function handleCreate(payload: ProductPayload) {
    await createProduct(payload, language);
    router.push("/products");
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">{strings.createProductTitle}</h2>
        <Link href="/products" className="text-sm font-semibold text-black underline">
          {strings.backToList}
        </Link>
      </div>

      <ProductForm submitLabel={strings.createProductButton} onSubmit={handleCreate} />
    </section>
  );
}
