import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiCheckSquare,
  FiCreditCard,
  FiSettings,
} from "react-icons/fi";

/**
 * Sidebar component.
 * Provides navigation between Karchin's main pages.
 */

function Sidebar() {
  // Navigation items displayed in the sidebar
  const navigationItems = [
    {
      title: "داشبورد",
      path: "/",
      icon: FiGrid,
    },
    {
      title: "وظایف",
      path: "/tasks",
      icon: FiCheckSquare,
    },
    {
      title: "تراکنش‌ها",
      path: "/transactions",
      icon: FiCreditCard,
    },
    {
      title: "تنظیمات",
      path: "/settings",
      icon: FiSettings,
    },
  ];

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-l border-border bg-surface p-5">
      {/* Application Logo */}
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
          K
        </div>

        <span className="text-xl font-bold text-foreground">Karchin</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-surface-secondary hover:text-foreground"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="mt-auto rounded-xl bg-surface-secondary p-4">
        <p className="text-sm font-semibold text-foreground">خوش آمدید!</p>

        <p className="mt-1 text-xs text-muted">فضای شخصی شما</p>
      </div>
    </aside>
  );
}

export default Sidebar;
