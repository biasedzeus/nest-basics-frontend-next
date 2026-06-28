"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Upload",
      href: "/dashboard",
      icon: "cloud_upload",
    },
    {
      name: "Document Library",
      href: "/library",
      icon: "book",
    },
    {
      name: "AI Chat Editor",
      href: "/chat",
      icon: "chat",
    },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm transition-all duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed left-0 top-0 h-full w-sidebar-width bg-surface border-r border-outline-variant flex flex-col p-4 gap-4 z-50 transition-all duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined font-bold text-xl">work</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base text-primary leading-none">GetHired</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-70 mt-0.5">
                Workspace
              </span>
            </div>
          </div>
          {/* Close button for Mobile */}
          <button
            onClick={onClose}
            className="lg:hidden p-1 text-on-surface-variant hover:text-on-surface rounded-lg hover:bg-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* CTA */}
        <Link href="/dashboard" className="w-full" onClick={onClose}>
          <button className="mb-2 w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-semibold transition-all hover:brightness-110 active:scale-95 shadow-sm shadow-primary/20 cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Document
          </button>
        </Link>

        {/* Main Navigation */}
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/15"
                    : "text-on-surface-variant hover:bg-surface-variant/40 hover:text-on-surface"
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Navigation */}
        <div className="mt-auto border-t border-outline-variant/30 pt-3 space-y-1">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface transition-all text-sm font-medium rounded-lg hover:bg-surface-variant/20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">home</span>
            <span>Landing Page</span>
          </Link>
          <div className="flex items-center gap-3 px-3 py-2 text-on-surface-variant text-sm">
            <span className="material-symbols-outlined text-[20px]">help_outline</span>
            <span className="font-medium">Help</span>
          </div>
        </div>
      </aside>
    </>
  );
}
