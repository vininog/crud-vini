"use client";

import { useAppLanguage } from "@/app/components/app-language";
import CartDetailsModal from "@/app/carts/components/cart-details-modal";
import { getCartsConstants } from "@/app/carts/constants";
import { getCustomerCartDetails, listCustomersWithCarts } from "@/lib/carts-api";
import { CustomerCartDetails, CustomerCartSummary } from "@/types/cart";
import { Eye } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

function formatCurrencyByLanguage(value: string, language: "en" | "pt" | "es") {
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

export default function CartsPage() {
  const { language } = useAppLanguage();
  const strings = getCartsConstants(language);

  const [customers, setCustomers] = useState<CustomerCartSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
  const [cartDetails, setCartDetails] = useState<CustomerCartDetails | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [detailsErrorMessage, setDetailsErrorMessage] = useState("");

  const loadCustomers = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const data = await listCustomersWithCarts(language);
      setCustomers(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : strings.loadCustomersError;
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }, [language, strings.loadCustomersError]);

  useEffect(() => {
    void loadCustomers();
  }, [loadCustomers]);

  async function openDetails(customerId: number) {
    setSelectedCustomerId(customerId);
    setCartDetails(null);
    setDetailsErrorMessage("");
    setIsLoadingDetails(true);

    try {
      const details = await getCustomerCartDetails(customerId, language);
      setCartDetails(details);
    } catch (error) {
      const message = error instanceof Error ? error.message : strings.loadDetailsError;
      setDetailsErrorMessage(message);
    } finally {
      setIsLoadingDetails(false);
    }
  }

  function closeDetails() {
    setSelectedCustomerId(null);
    setCartDetails(null);
    setDetailsErrorMessage("");
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-black">{strings.cartsTitle}</h2>

      {errorMessage ? <p className="text-sm font-medium text-red-700">{errorMessage}</p> : null}

      {isLoading ? (
        <p className="text-sm font-medium text-black">{strings.loadingCustomers}</p>
      ) : (
        <div className="overflow-auto rounded-xl border border-black/10 bg-white">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#f0c609]/80 text-sm text-black">
                <th className="px-3 py-2 text-center">{strings.customerId}</th>
                <th className="px-3 py-2 text-center">{strings.customerName}</th>
                <th className="px-3 py-2 text-center">{strings.totalItems}</th>
                <th className="px-3 py-2 text-center">{strings.totalValue}</th>
                <th className="px-3 py-2 text-center">{strings.actions}</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-3 py-4 text-center text-sm text-black">
                    {strings.noCustomersFound}
                  </td>
                </tr>
              ) : (
                customers.map((customer, index) => (
                  <tr
                    key={customer.customerId}
                    className={`border-t border-black/10 text-sm text-black ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-3 py-2 text-center">{customer.customerId}</td>
                    <td className="px-3 py-2 text-center">{customer.customerName}</td>
                    <td className="px-3 py-2 text-center">{customer.totalItems}</td>
                    <td className="px-3 py-2 text-center">
                      {formatCurrencyByLanguage(customer.totalValue, language)}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => void openDetails(customer.customerId)}
                          className="rounded-md border border-black/15 p-2 font-medium text-black"
                          title={strings.details}
                          aria-label={strings.details}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <CartDetailsModal
        isOpen={selectedCustomerId !== null}
        isLoading={isLoadingDetails}
        errorMessage={detailsErrorMessage}
        cartDetails={cartDetails}
        constants={strings}
        formatCurrency={(value) => formatCurrencyByLanguage(value, language)}
        onClose={closeDetails}
      />
    </section>
  );
}
