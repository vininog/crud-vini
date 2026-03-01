"use client";

import { useState } from "react";
import { AppLanguageProvider } from "./app-language";
import Breadcrumb from "./breadcrumb";
import Footer from "./footer";
import Header from "./header/index";
import Sidebar from "./sidebar/index";

type AppShellProps = {
  children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <AppLanguageProvider>
      <div className="min-h-screen bg-[#f5f5f5] text-black">
        <Header />

        <div className="flex pt-16 pb-14">
          <Sidebar
            isCollapsed={isSidebarCollapsed}
            onToggle={() => setIsSidebarCollapsed((prev) => !prev)}
          />

          <main className="min-h-[calc(100vh-7.5rem)] flex-1 overflow-auto p-4 md:p-6">
            <div className="h-full min-h-[calc(100vh-10.5rem)] rounded-2xl bg-gray-100 p-4 text-black md:p-6">
              <Breadcrumb />
              {children}
            </div>
          </main>
        </div>

        <Footer />
      </div>
    </AppLanguageProvider>
  );
}
