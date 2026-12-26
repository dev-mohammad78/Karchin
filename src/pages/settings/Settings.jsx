import {
  FiMonitor,
  FiGlobe,
  FiCheckSquare,
  FiDatabase,
  FiSun,
  FiMoon,
} from "react-icons/fi";

import useThemeStore from "../../stores/themeStore";

/**
 * Settings page.
 * Provides sections for customizing Karchin and managing personal data.
 */
function Settings() {
  // Get the current theme and theme update action
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">تنظیمات</h1>
        <p className="mt-2 text-sm text-muted">
          مدیریت و شخصی‌سازی فضای کارچین
        </p>
      </div>

      {/* Appearance settings */}
      <section className="rounded-2xl border border-border bg-surface p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <FiMonitor size={22} />
          </div>

          <div>
            <h2 className="font-semibold text-foreground">ظاهر برنامه</h2>
            <p className="mt-1 text-sm text-muted">انتخاب حالت نمایش کارچین</p>
          </div>
        </div>

        {/* Theme selection */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm transition ${
              theme === "light"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted hover:bg-surface-secondary"
            }`}
          >
            <FiSun size={20} />
            روشن
          </button>

          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm transition ${
              theme === "dark"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted hover:bg-surface-secondary"
            }`}
          >
            <FiMoon size={20} />
            تاریک
          </button>
        </div>
      </section>
    </div>
  );
}

export default Settings;
