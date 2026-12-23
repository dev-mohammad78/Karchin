import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import Sidebar from "./Sidebar";

/**
 * MainLayout component.
 * Provides the shared responsive layout for all pages.
 * Controls the mobile sidebar visibility.
 */
function MainLayout({ children }) {
  // Controls whether the mobile sidebar is open
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Closes the mobile sidebar
  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Main navigation */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile header */}
        <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-3 lg:hidden">
          <span className="text-lg font-bold text-foreground">Karchin</span>

          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-2 text-foreground hover:bg-surface-secondary"
            aria-label="باز کردن منو"
            aria-expanded={isSidebarOpen}
          >
            <FiMenu size={22} />
          </button>
        </header>

        {/* Page content */}
        <main className="w-full min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
