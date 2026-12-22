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
      title: "مدیریت هزینه‌ها",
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
    <aside className="flex h-screen w-20 shrink-0 flex-col items-center border-l border-border bg-surface p-3 lg:w-64 lg:items-stretch lg:p-5">
      {/* Application Logo */}
      <div className="mb-10 flex items-center justify-center gap-3 lg:justify-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
          K
        </div>

        <span className="hidden text-xl font-bold text-foreground lg:block">
          Karchin
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex w-full flex-col items-center gap-2 lg:items-stretch">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              title={item.title}
              className={({ isActive }) =>
                `flex w-full items-center justify-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors lg:justify-start lg:px-4 ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-surface-secondary hover:text-foreground"
                }`
              }
            >
              <Icon size={20} className="shrink-0" />

              <span className="hidden lg:block">{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="mt-auto hidden rounded-xl bg-surface-secondary p-4 lg:block">
        <p className="text-sm font-semibold text-foreground">خوش آمدید!</p>

        <p className="mt-1 text-xs text-muted">فضای شخصی شما</p>
      </div>
    </aside>
  );
}

export default Sidebar;
