"use client";

import { deleteUser, listUsers } from "@/lib/users-api";
import { User } from "@/types/user";
import { Eye, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppLanguage } from "@/app/components/app-language";
import Pagination from "./components/pagination";
import { getUsersConstants } from "./constants";

type SortKey = "id" | "name" | "age" | "cpf" | "email";

type SortDirection = "asc" | "desc";

type Filters = {
  id: string;
  name: string;
  age: string;
  cpf: string;
  email: string;
};

export default function UsersPage() {
  const ITEMS_PER_PAGE = 10;
  const { language } = useAppLanguage();
  const strings = getUsersConstants(language);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [filters, setFilters] = useState<Filters>({
    id: "",
    name: "",
    age: "",
    cpf: "",
    email: "",
  });
  const [currentPage, setCurrentPage] = useState(1);

  const loadUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const data = await listUsers(language);
      setUsers(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : strings.usersLoadError;
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }, [language, strings.usersLoadError]);

  async function handleDelete(id: number) {
    const confirmed = window.confirm(strings.confirmDeleteUser);

    if (!confirmed) {
      return;
    }

    try {
      await deleteUser(id, language);
      await loadUsers();
    } catch (error) {
      const message = error instanceof Error ? error.message : strings.userDeleteError;
      setErrorMessage(message);
    }
  }

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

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

  const displayedUsers = useMemo(() => {
    const filteredUsers = users.filter((user) => {
      const idMatch = String(user.id).includes(filters.id.trim());
      const nameMatch = user.name.toLowerCase().includes(filters.name.trim().toLowerCase());
      const ageMatch = String(user.age).includes(filters.age.trim());
      const cpfMatch = user.cpf.includes(filters.cpf.trim());
      const emailMatch = user.email.toLowerCase().includes(filters.email.trim().toLowerCase());

      return idMatch && nameMatch && ageMatch && cpfMatch && emailMatch;
    });

    const sortedUsers = [...filteredUsers].sort((firstUser, secondUser) => {
      const firstValue = firstUser[sortKey];
      const secondValue = secondUser[sortKey];

      if (typeof firstValue === "number" && typeof secondValue === "number") {
        return sortDirection === "asc" ? firstValue - secondValue : secondValue - firstValue;
      }

      const comparisonResult = String(firstValue).localeCompare(String(secondValue), undefined, {
        sensitivity: "base",
      });

      return sortDirection === "asc" ? comparisonResult : -comparisonResult;
    });

    return sortedUsers;
  }, [users, filters, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(displayedUsers.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortKey, sortDirection]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return displayedUsers.slice(startIndex, endIndex);
  }, [currentPage, displayedUsers]);

  function getSortIndicator(column: SortKey) {
    if (sortKey !== column) {
      return "↕";
    }

    return sortDirection === "asc" ? "↑" : "↓";
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">{strings.usersTitle}</h2>
        <Link
          href="/users/new"
          className="rounded-md bg-[#f0c609] px-4 py-2 text-sm font-semibold text-black"
        >
          {strings.insertNewUser}
        </Link>
      </div>

      {errorMessage ? <p className="text-sm font-medium text-red-700">{errorMessage}</p> : null}

      {isLoading ? (
        <p className="text-sm font-medium text-black">{strings.loadingUsers}</p>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-2 rounded-xl border border-black/10 bg-white p-3 md:grid-cols-5">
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
              value={filters.name}
              onChange={(event) => handleFilterChange("name", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.name}
            />
            <input
              value={filters.age}
              onChange={(event) => handleFilterChange("age", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.age}
            />
            <input
              value={filters.cpf}
              onChange={(event) => handleFilterChange("cpf", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.cpf}
            />
            <input
              value={filters.email}
              onChange={(event) => handleFilterChange("email", event.target.value)}
              className="w-full rounded-md border border-black/15 px-2 py-1 text-center outline-none"
              placeholder={strings.email}
            />
          </div>

          <div className="overflow-auto rounded-xl border border-black/10 bg-white">
            <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#f0c609]/80 text-sm text-black">
                <th
                  className="cursor-pointer px-3 py-2 text-center"
                  onClick={() => handleSort("id")}
                >
                  {strings.id} {getSortIndicator("id")}
                </th>
                <th
                  className="cursor-pointer px-3 py-2 text-center"
                  onClick={() => handleSort("name")}
                >
                  {strings.name} {getSortIndicator("name")}
                </th>
                <th
                  className="cursor-pointer px-3 py-2 text-center"
                  onClick={() => handleSort("age")}
                >
                  {strings.age} {getSortIndicator("age")}
                </th>
                <th
                  className="cursor-pointer px-3 py-2 text-center"
                  onClick={() => handleSort("cpf")}
                >
                  {strings.cpf} {getSortIndicator("cpf")}
                </th>
                <th
                  className="cursor-pointer px-3 py-2 text-center"
                  onClick={() => handleSort("email")}
                >
                  {strings.email} {getSortIndicator("email")}
                </th>
                <th className="px-3 py-2 text-center">{strings.actions}</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-4 text-center text-sm text-black">
                    {strings.noUsersFound}
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`border-t border-black/10 text-sm text-black ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-3 py-2 text-center">{user.id}</td>
                    <td className="px-3 py-2 text-center">{user.name}</td>
                    <td className="px-3 py-2 text-center">{user.age}</td>
                    <td className="px-3 py-2 text-center">{user.cpf}</td>
                    <td className="px-3 py-2 text-center">{user.email}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          href={`/users/${user.id}`}
                          className="rounded-md border border-black/15 p-2 font-medium text-black"
                          title={strings.view}
                          aria-label={strings.view}
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/users/${user.id}/edit`}
                          className="rounded-md border border-black/15 p-2 font-medium text-black"
                          title={strings.edit}
                          aria-label={strings.edit}
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => void handleDelete(user.id)}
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
