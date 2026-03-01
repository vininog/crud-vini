import Link from "next/link";
import { ChevronLeft, ChevronRight, House, Package, ShoppingCart, Users } from "lucide-react";
import { useAppLanguage } from "@/app/components/app-language";
import { getSidebarConstants } from "./constants";

type SidebarProps = {
  isCollapsed: boolean;
  onToggle: () => void;
};

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const { language } = useAppLanguage();
  const constants = getSidebarConstants(language);

  return (
    <aside
      className={`relative sticky top-16 h-[calc(100vh-7.5rem)] border-r border-black/10 bg-white p-3 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="absolute top-3 z-10 flex h-10 w-10 appearance-none items-center justify-center rounded-full bg-transparent text-black hover:bg-[#f0c609]"
        style={{
          left: isCollapsed ? "50%" : "calc(100% - 2.75rem)",
          transform: isCollapsed ? "translateX(-50%)" : "translateX(0)",
          transition: "left 300ms ease-in-out, transform 300ms ease-in-out, background-color 200ms ease-in-out",
          border: "none",
          outline: "none",
        }}
      >
        {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
      </button>

      <nav className="mt-14 flex flex-col gap-2">
        <Link
          href="/home"
          className={`rounded-md px-2 py-2 text-sm font-semibold text-black hover:bg-[#f0c609] ${
            isCollapsed ? "flex items-center justify-center" : "flex items-center gap-2"
          }`}
          aria-label={constants.homeMenu}
          title={constants.homeMenu}
        >
          <House className="h-5 w-5" />
          {!isCollapsed && <span>{constants.homeMenu}</span>}
        </Link>

        <Link
          href="/users"
          className={`rounded-md px-2 py-2 text-sm font-semibold text-black hover:bg-[#f0c609] ${
            isCollapsed ? "flex items-center justify-center" : "flex items-center gap-2"
          }`}
          aria-label={constants.usersMenu}
          title={constants.usersMenu}
        >
          <Users className="h-5 w-5" />
          {!isCollapsed && <span>{constants.usersMenu}</span>}
        </Link>

        <Link
          href="/products"
          className={`rounded-md px-2 py-2 text-sm font-semibold text-black hover:bg-[#f0c609] ${
            isCollapsed ? "flex items-center justify-center" : "flex items-center gap-2"
          }`}
          aria-label={constants.productsMenu}
          title={constants.productsMenu}
        >
          <Package className="h-5 w-5" />
          {!isCollapsed && <span>{constants.productsMenu}</span>}
        </Link>

        <Link
          href="/carts"
          className={`rounded-md px-2 py-2 text-sm font-semibold text-black hover:bg-[#f0c609] ${
            isCollapsed ? "flex items-center justify-center" : "flex items-center gap-2"
          }`}
          aria-label={constants.cartsMenu}
          title={constants.cartsMenu}
        >
          <ShoppingCart className="h-5 w-5" />
          {!isCollapsed && <span>{constants.cartsMenu}</span>}
        </Link>
      </nav>
    </aside>
  );
}
