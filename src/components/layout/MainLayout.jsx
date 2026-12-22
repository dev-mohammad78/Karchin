import Sidebar from "./Sidebar";

/**
 * MainLayout component.
 * Provides the shared application layout
 * for all pages with sidebar navigation.
 */

function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Main Navigation */}
      <Sidebar />

      {/* Page Content */}
      <main className="min-w-0 flex-1 p-8">{children}</main>
    </div>
  );
}

export default MainLayout;
