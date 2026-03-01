import axios from "axios";
import { AppLanguage } from "@/app/components/app-language";
import { Product, ProductPayload } from "@/types/product";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";

const productsClient = axios.create({
  baseURL: API_BASE_URL,
});

function handleProductsApiError(error: unknown, fallbackMessage: string): never {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    const message = error.response?.data?.message;
    throw new Error(message || fallbackMessage);
  }

  throw new Error(fallbackMessage);
}

export async function listProducts(language: AppLanguage) {
  try {
    const response = await productsClient.get<Product[]>("/products", {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleProductsApiError(error, "Could not load products");
  }
}

export async function getProductById(id: number, language: AppLanguage) {
  try {
    const response = await productsClient.get<Product>(`/products/${id}`, {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleProductsApiError(error, "Could not load product");
  }
}

export async function createProduct(payload: ProductPayload, language: AppLanguage) {
  try {
    const response = await productsClient.post<Product>("/products", payload, {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleProductsApiError(error, "Could not create product");
  }
}

export async function updateProduct(id: number, payload: ProductPayload, language: AppLanguage) {
  try {
    const response = await productsClient.put<Product>(`/products/${id}`, payload, {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleProductsApiError(error, "Could not update product");
  }
}

export async function deleteProduct(id: number, language: AppLanguage) {
  try {
    await productsClient.delete(`/products/${id}`, {
      headers: { "x-lang": language },
    });
  } catch (error) {
    handleProductsApiError(error, "Could not delete product");
  }
}
