import { NavLink } from "react-router-dom";

import {
  Wallet,
  LayoutDashboard,
  ArrowLeftRight,
  Layers,
  Target,
  ChartColumn,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  {
    name: "Transações",
    icon: ArrowLeftRight,
    path: "/transactions",
  },

  {
    name: "Categorias",
    icon: Layers,
    path: "/categories",
  },

  {
    name: "Metas financeiras",
    icon: Target,
    path: "/goals",
  },

  {
    name: "Relatórios",
    icon: ChartColumn,
    path: "/reports",
  },

  {
    name: "Configurações",
    icon: Settings,
    path: "/settings",
  },
];

interface SidebarProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

function Sidebar({ mobile = false, onNavigate }: SidebarProps) {
  return (
    <aside
      className={`bg-sidebar flex-col shrink-0 p-5
    ${
      mobile
        ? "flex w-full border-b border-border"
        : "hidden md:flex w-64 min-h-screen border-r border-border"
    }`}
    >
      {/*Identidade Visual*/}

      <div className="flex items-center gap-3 mb-10">
        <Wallet size={32} className="text-primary" />

        <h1 className="text-2xl font-bold text-primary">FinControl</h1>
      </div>

      {/*Menu De Navegação*/}

      <nav className="flex-1" aria-label="Menu principal">
        <p className="text-xs font-semibold text-text-secondary mb-4 uppercase">
          Menu principal
        </p>

        <ul className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `flex items-center gap-3
            w-full px-4 py-3 rounded-lg
            text-sm font-medium transition-colors
            ${
              isActive
                ? "bg-card text-primary"
                : "text-text-secondary hover:bg-card hover:text-text-primary"
            }`
                  }
                >
                  <Icon size={20} />

                  <span>{item.name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/*Rodapé do Sidebar*/}

      <div className="border-t border-border pt-4">
        <button
          type="button"
          className="flex items-center gap-3 w-full
            px-4 py-3 rounded-lg text-danger
            hover:bg-card transition-colors"
        >
          <LogOut size={20} />
          <span>Sair</span>
        </button>

        <p
          className="text-xs text-text-secondary
          text-center mt-4"
        >
          FinControl v1.0
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
