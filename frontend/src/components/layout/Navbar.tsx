import { Bell, Search, Moon, Sun, Monitor } from 'lucide-react';
import { useThemeStore } from '../../stores/themeStore';
import { cn } from '../../lib/utils';

export default function Navbar() {
  const { theme, setTheme } = useThemeStore();

  const themeOptions = [
    { value: 'light' as const, icon: Sun, label: 'Light' },
    { value: 'dark' as const, icon: Moon, label: 'Dark' },
    { value: 'system' as const, icon: Monitor, label: 'System' },
  ];

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]">
      {/* Search bar */}
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
          <input
            type="text"
            placeholder="Search transactions, merchants..."
            className="input-field pl-10 py-2 text-sm"
            id="global-search"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Theme switcher */}
        <div className="flex items-center bg-[var(--color-bg-secondary)] rounded-xl p-1">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setTheme(option.value)}
              className={cn(
                'p-1.5 rounded-lg transition-all duration-200',
                theme === option.value
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              )}
              title={option.label}
              id={`theme-${option.value}`}
            >
              <option.icon className="w-4 h-4" />
            </button>
          ))}
        </div>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-xl text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
          id="notifications-btn"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-danger-500" />
        </button>

        {/* User avatar */}
        <button
          className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-[var(--color-bg-secondary)] transition-colors"
          id="user-menu-btn"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
            U
          </div>
        </button>
      </div>
    </header>
  );
}
