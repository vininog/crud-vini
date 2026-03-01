"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppLanguage } from "@/app/components/app-language";
import { getBreadcrumbConstants } from "./constants";

export default function Breadcrumb() {
  const pathname = usePathname();
  const { language } = useAppLanguage();
  const constants = getBreadcrumbConstants(language);

  const rawSegments = pathname.split("/").filter(Boolean);

  const items = rawSegments.map((segment, index) => {
    const href = `/${rawSegments.slice(0, index + 1).join("/")}`;
    const isNumeric = /^\d+$/.test(segment);
    const previousSegment = rawSegments[index - 1];

    let label = segment;

    if (segment === "home") {
      label = constants.home;
    } else if (segment === "users") {
      label = constants.users;
    } else if (segment === "products") {
      label = constants.products;
    } else if (segment === "carts") {
      label = constants.carts;
    } else if (segment === "new") {
      label = constants.new;
    } else if (segment === "edit") {
      label = constants.edit;
    } else if (isNumeric) {
      if (previousSegment === "users") {
        label = `${constants.userPrefix} ${segment}`;
      } else if (previousSegment === "products") {
        label = `${constants.productPrefix} ${segment}`;
      }
    }

    return { href, label };
  });

  const baseItems = [{ href: "/home", label: constants.home }];
  const allItems = pathname === "/home" ? baseItems : [...baseItems, ...items];

  return (
    <nav aria-label="breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-black/70">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;

          return (
            <li key={`${item.href}-${item.label}`} className="flex items-center gap-2">
              {isLast ? (
                <span className="text-black">{item.label}</span>
              ) : (
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              )}
              {!isLast ? <span>/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
