import { useState } from "react";
import type { ReactNode } from "react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

interface DashboardLayoutProps {
  title: string;
  children: ReactNode;
}

function DashboardLayout({ title, children }: DashboardLayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen((previousState) => !previousState);
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Desktop */}
      <Sidebar />

      {/* Área principal */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <Header
          title={title}
          isMenuOpen={isMenuOpen}
          onMenuClick={toggleMenu}
        />

        {/* Sidebar Mobile */}
        <div id="mobile-menu" className={isMenuOpen ? "md:hidden" : "hidden"}>
          <Sidebar mobile onNavigate={() => setIsMenuOpen(false)} />
        </div>

        {/* Conteúdo dinâmico */}
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
