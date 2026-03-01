import axios from "axios";
import { AppLanguage } from "@/app/components/app-language";
import { CustomerCartDetails, CustomerCartSummary } from "@/types/cart";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";

const cartsClient = axios.create({
  baseURL: API_BASE_URL,
});

function handleCartsApiError(error: unknown, fallbackMessage: string): never {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    const message = error.response?.data?.message;
    throw new Error(message || fallbackMessage);
  }

  throw new Error(fallbackMessage);
}

export async function listCustomersWithCarts(language: AppLanguage) {
  try {
    const response = await cartsClient.get<CustomerCartSummary[]>("/carts/customers", {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleCartsApiError(error, "Could not load customer carts");
  }
}

export async function getCustomerCartDetails(customerId: number, language: AppLanguage) {
  try {
    const response = await cartsClient.get<CustomerCartDetails>(`/carts/customers/${customerId}`, {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleCartsApiError(error, "Could not load cart details");
  }
}
