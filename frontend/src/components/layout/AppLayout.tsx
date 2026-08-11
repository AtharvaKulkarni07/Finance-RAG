import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

/**
 * AppLayout — The main authenticated layout shell.
 * 
 * Structure:
 * ┌──────────────────────────────────────────────┐
 * │  Sidebar  │          Navbar                  │
 * │           │──────────────────────────────────│
 * │           │                                  │
 * │           │          <Outlet />               │
 * │           │          (Page Content)           │
 * │           │                                  │
 * └──────────────────────────────────────────────┘
 * 
 * <Outlet /> is React Router's slot for nested route content.
 * This lets us keep the sidebar/navbar persistent across pages
 * without re-mounting them on navigation.
 */
export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-bg-secondary)]">
      {/* Sidebar — fixed left panel */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top navbar */}
        <Navbar />

        {/* Page content with scroll */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
