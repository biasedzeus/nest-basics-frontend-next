"use client";

import { ThemeToggle } from "./theme-toggle";

interface HeaderProps {
  title?: string;
  onSearchChange?: (val: string) => void;
  searchValue?: string;
  onMenuClick?: () => void;
}

export function Header({ title, onSearchChange, searchValue, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex justify-between items-center px-4 md:px-6 w-full h-14 bg-surface/80 backdrop-blur-md border-b border-outline-variant/40 transition-all duration-300">
      {/* Search Bar / Title / Menu Trigger */}
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="lg:hidden p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 rounded-lg transition-all cursor-pointer flex items-center justify-center"
            title="Open Menu"
          >
            <span className="material-symbols-outlined text-[22px]">menu</span>
          </button>
        )}

        {onSearchChange ? (
          <div className="relative flex items-center group">
            <span className="absolute left-3 text-on-surface-variant/60 material-symbols-outlined text-[18px]">
              search
            </span>
            <input
              value={searchValue || ""}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 pr-3 py-1.5 bg-surface-container-high/40 border border-outline-variant/30 rounded-xl w-[180px] sm:w-[240px] focus:ring-2 focus:ring-primary/45 focus:border-primary/45 focus:outline-none transition-all font-sans text-[13px] text-on-surface placeholder:text-on-surface-variant/40"
              placeholder="Search workspace..."
              type="text"
            />
          </div>
        ) : (
          <h1 className="text-base sm:text-lg font-bold tracking-tight text-on-surface line-clamp-1">
            {title || "GetHired Workspace"}
          </h1>
        )}
      </div>

      {/* Right Tools: Theme Toggle, Notifications, User Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeToggle />

        <button className="hidden sm:inline-block px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold text-primary hover:bg-primary/20 transition-all cursor-pointer">
          AI Workspace
        </button>

        <div className="flex items-center gap-0.5">
          <button className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 transition-all rounded-lg material-symbols-outlined cursor-pointer text-[20px]">
            notifications
          </button>
          <button className="hidden md:block p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 transition-all rounded-lg material-symbols-outlined cursor-pointer text-[20px]">
            apps
          </button>
        </div>

        <div className="w-8 h-8 rounded-full border border-surface-container-high shadow-sm overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/45 transition-all flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-full h-full object-cover"
            alt="User profile avatar"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR3KGNYsKk3yeKXi24_RfS77YQEx4ZuQ8ekBsHXVI3sYAZm3H2oCqid9olVP1sfdKGSz9l0xxANueKT88x7oK7Y2CwFwulTQ7CBkogbIBPSrMf48yR-DbkTfrW1GjalJEWelEYc2Mk2ICeiTULeLoiaJkSiV6ACE7xv_VNtJZ8Hk5Iz6nV7O7n1ZAbtebLi9JccoLttIDG0JXGNYHKDJj-YnDvfEfGiOGzpVVtC7GzvusGXmbw0yZDacSWyX9JcpCXxUTzMJELAM7X"
          />
        </div>
      </div>
    </header>
  );
}
