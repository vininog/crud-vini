"use client";

import { useAppLanguage } from "@/app/components/app-language";
import Pagination from "@/app/users/components/pagination";
import { deleteProduct, listProducts } from "@/lib/products-api";
import { Product } from "@/types/product";
import { Eye, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getProductsConstants } from "./constants";

type SortKey = "id" | "code" | "name" | "description" | "version" | "value";

type SortDirection = "asc" | "desc";

type Filters = {
  id: string;
  code: string;
  name: string;
  description: string;
  version: string;
  value: string;
};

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

export default function ProductsPage() {
  const ITEMS_PER_PAGE = 10;
  const { language } = useAppLanguage();
  const strings = getProductsConstants(language);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [filters, setFilters] = useState<Filters>({
    id: "",
    code: "",
    name: "",
    description: "",
    version: "",
    value: "",
  });
  const [currentPage, setCurrentPage] = useState(1);

  const loadProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const data = await listProducts(language);
      setProducts(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : strings.productsLoadError;
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }, [language, strings.productsLoadError]);

  async function handleDelete(id: number) {
    const confirmed = window.confirm(strings.confirmDeleteProduct);

    if (!confirmed) {
      return;
    }

    try {
      await deleteProduct(id, language);
      await loadProducts();
    } catch (error) {
      const message = error instanceof Error ? error.message : strings.productDeleteError;
      setErrorMessage(message);
    }
  }

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  function handleSort(nextSortKey: SortKey) {
    if (sortKey === nextSortKey) {
      setSortDirection((previousDirection) => (previousDirection === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(nextSortKey);
    setSortDirection("asc");
  }

  function handleFilterChange(field: keyof Filters, value: string) {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [field]: value,
    }));
  }

  const displayedProducts = useMemo(() => {
    const filteredProducts = products.filter((product) => {
      const idMatch = String(product.id).includes(filters.id.trim());
      const codeMatch = product.code.toLowerCase().includes(filters.code.trim().toLowerCase());
      const nameMatch = product.name.toLowerCase().includes(filters.name.trim().toLowerCase());
      const descriptionMatch = product.description
        .toLowerCase()
        .includes(filters.description.trim().toLowerCase());
      const versionMatch = product.version.toLowerCase().includes(filters.version.trim().toLowerCase());
      const valueMatch = product.value.includes(filters.value.trim());

      return idMatch && codeMatch && nameMatch && descriptionMatch && versionMatch && valueMatch;
    });

    const sortedProducts = [...filteredProducts].sort((firstProduct, secondProduct) => {
      const firstValue = firstProduct[sortKey];
      const secondValue = secondProduct[sortKey];

      if (sortKey === "id") {
        return sortDirection === "asc"
          ? Number(firstValue) - Number(secondValue)
          : Number(secondValue) - Number(firstValue);
      }

      if (sortKey === "value") {
        return sortDirection === "asc"
          ? Number(firstValue) - Number(secondValue)
          : Number(secondValue) - Number(firstValue);
      }

      const comparisonResult = String(firstValue).localeCompare(String(secondValue), undefined, {
        sensitivity: "base",
      });

      return sortDirection === "asc" ? comparisonResult : -comparisonResult;
    });

    return sortedProducts;
  }, [products, filters, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(displayedProducts.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortKey, sortDirection]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return displayedProducts.slice(startIndex, endIndex);
  }, [currentPage, displayedProducts]);

  function getSortIndicator(column: SortKey) {
    if (sortKey !== column) {
      return "↕";
    }

    return sortDirection === "asc" ? "↑" : "↓";
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">{strings.productsTitle}</h2>
        <Link
          href="/products/new"
          className="rounded-md bg-[#f0c609] px-4 py-2 text-sm font-semibold text-black"
        >
          {strings.insertNewProduct}
        </Link>
      </div>

      {errorMessage ? <p className="text-sm font-medium text-red-700">{errorMessage}</p> : null}

      {isLoading ? (
        <p className="text-sm font-medium text-black">{strings.loadingProducts}</p>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-2 rounded-xl border border-black/10 bg-white p-3 md:grid-cols-6">
            <h3 className="col-span-full mb-1 text-center text-base font-bold text-black">
              {strings.filtersTitle}
            </h3>

            <input
              value={filters.id}
              onChange={(event) => handleFilterChange("id", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.id}
            />
            <input
              value={filters.code}
              onChange={(event) => handleFilterChange("code", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.code}
            />
            <input
              value={filters.name}
              onChange={(event) => handleFilterChange("name", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.name}
            />
            <input
              value={filters.description}
              onChange={(event) => handleFilterChange("description", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.description}
            />
            <input
              value={filters.version}
              onChange={(event) => handleFilterChange("version", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.version}
            />
            <input
              value={filters.value}
              onChange={(event) => handleFilterChange("value", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.value}
            />
          </div>

          <div className="overflow-auto rounded-xl border border-black/10 bg-white">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-[#f0c609]/80 text-sm text-black">
                  <th className="cursor-pointer px-3 py-2 text-center" onClick={() => handleSort("id")}>
                    {strings.id} {getSortIndicator("id")}
                  </th>
                  <th className="cursor-pointer px-3 py-2 text-center" onClick={() => handleSort("code")}>
                    {strings.code} {getSortIndicator("code")}
                  </th>
                  <th className="cursor-pointer px-3 py-2 text-center" onClick={() => handleSort("name")}>
                    {strings.name} {getSortIndicator("name")}
                  </th>
                  <th
                    className="cursor-pointer px-3 py-2 text-center"
                    onClick={() => handleSort("description")}
                  >
                    {strings.description} {getSortIndicator("description")}
                  </th>
                  <th className="cursor-pointer px-3 py-2 text-center" onClick={() => handleSort("version")}>
                    {strings.version} {getSortIndicator("version")}
                  </th>
                  <th className="cursor-pointer px-3 py-2 text-center" onClick={() => handleSort("value")}>
                    {strings.value} {getSortIndicator("value")}
                  </th>
                  <th className="px-3 py-2 text-center">{strings.actions}</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-3 py-4 text-center text-sm text-black">
                      {strings.noProductsFound}
                    </td>
                  </tr>
                ) : (
                  paginatedProducts.map((product, index) => (
                    <tr
                      key={product.id}
                      className={`border-t border-black/10 text-sm text-black ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <td className="px-3 py-2 text-center">{product.id}</td>
                      <td className="px-3 py-2 text-center">{product.code}</td>
                      <td className="px-3 py-2 text-center">{product.name}</td>
                      <td className="px-3 py-2 text-center">{product.description}</td>
                      <td className="px-3 py-2 text-center">{product.version}</td>
                      <td className="px-3 py-2 text-center">{formatCurrency(product.value, language)}</td>
                      <td className="px-3 py-2">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/products/${product.id}`}
                            className="rounded-md border border-black/15 p-2 font-medium text-black"
                            title={strings.view}
                            aria-label={strings.view}
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            href={`/products/${product.id}/edit`}
                            className="rounded-md border border-black/15 p-2 font-medium text-black"
                            title={strings.edit}
                            aria-label={strings.edit}
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => void handleDelete(product.id)}
                            className="rounded-md border border-red-300 p-2 font-medium text-red-700"
                            title={strings.del}
                            aria-label={strings.del}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            previousLabel={strings.paginationPrevious}
            nextLabel={strings.paginationNext}
            pageLabel={strings.paginationLabel(currentPage, totalPages)}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
      )}
    </section>
  );
}
