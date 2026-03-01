import axios from "axios";
import { AppLanguage } from "@/app/components/app-language";
import { User, UserPayload } from "@/types/user";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";

const usersClient = axios.create({
  baseURL: API_BASE_URL,
});

function handleUsersApiError(error: unknown, fallbackMessage: string): never {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    const message = error.response?.data?.message;
    throw new Error(message || fallbackMessage);
  }

  throw new Error(fallbackMessage);
}

export async function listUsers(language: AppLanguage) {
  try {
    const response = await usersClient.get<User[]>("/users", {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleUsersApiError(error, "Could not load users");
  }
}

export async function getUserById(id: number, language: AppLanguage) {
  try {
    const response = await usersClient.get<User>(`/users/${id}`, {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleUsersApiError(error, "Could not load user");
  }
}

export async function createUser(payload: UserPayload, language: AppLanguage) {
  try {
    const response = await usersClient.post<User>("/users", payload, {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleUsersApiError(error, "Could not create user");
  }
}

export async function updateUser(id: number, payload: UserPayload, language: AppLanguage) {
  try {
    const response = await usersClient.put<User>(`/users/${id}`, payload, {
      headers: { "x-lang": language },
    });
    return response.data;
  } catch (error) {
    handleUsersApiError(error, "Could not update user");
  }
}

export async function deleteUser(id: number, language: AppLanguage) {
  try {
    await usersClient.delete(`/users/${id}`, {
      headers: { "x-lang": language },
    });
  } catch (error) {
    handleUsersApiError(error, "Could not delete user");
  }
}
