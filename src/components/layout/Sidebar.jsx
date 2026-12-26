import { NavLink } from "react-router-dom";

import {
  FiGrid,
  FiCheckSquare,
  FiCreditCard,
  FiSettings,
  FiX,
} from "react-icons/fi";

/**
 * Sidebar component.
 * Provides navigation between Karchin's main pages.
 * On mobile, it works as a slide-out navigation menu.
 */
function Sidebar({ isOpen, onClose }) {
  // Navigation items displayed in the sidebar
  const navigationItems = [
    { title: "داشبورد", path: "/", icon: FiGrid },
    { title: "وظایف", path: "/tasks", icon: FiCheckSquare },
    { title: "تراکنش‌ها", path: "/transactions", icon: FiCreditCard },
    { title: "تنظیمات", path: "/settings", icon: FiSettings },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex h-screen w-64 shrink-0 flex-col border-l border-border bg-surface p-5 transition-transform duration-300 lg:sticky lg:top-0 lg:z-20 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Logo and mobile close button */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
              K
            </div>
            <span className="text-xl font-bold text-foreground">Karchin</span>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-muted hover:bg-surface-secondary lg:hidden"
            aria-label="بستن منو"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex flex-col gap-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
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

        {/* Sidebar footer stays at the bottom */}
        <div className="mt-auto">
          {/* Welcome message */}
          <div className="rounded-xl bg-surface-secondary p-4">
            <p className="text-sm font-semibold text-foreground">خوش آمدید!</p>
            <p className="mt-1 text-xs text-muted">فضای شخصی شما</p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
