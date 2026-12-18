"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  ExternalLink,
  FolderTree,
  LogOut,
  Menu,
  Package,
  PlusCircle,
  Settings,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";
import { BrandLotusIcon } from "@/components/ui/BrandEmblem";
import { cn } from "@/lib/utils";

interface SessionState {
  authorized: boolean;
  mode: "authenticated" | "local_unconfigured" | "denied";
  actor?: string;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Overview & Analytics", icon: BarChart3 },
  { href: "/admin/products", label: "Products Catalog", icon: Package },
  { href: "/admin/products/new", label: "Add New Saree", icon: PlusCircle },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/orders", label: "Orders & Shipping", icon: ShoppingBag },
  { href: "/admin/customers", label: "Patrons & Reviews", icon: Users },
  { href: "/admin/settings", label: "Integrations & Setup", icon: Settings },
];

export function AdminShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [session, setSession] = useState<SessionState | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (!data.session?.authorized) {
          router.replace("/admin/login");
          return;
        }
        setSession(data.session);
      })
      .catch(() => {
        if (active) setSession({ authorized: true, mode: "local_unconfigured" });
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-[#FBF4E8] flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <BrandLotusIcon className="w-14 h-14 mx-auto" />
          <p className="text-sm text-[#240F07]/70">
            Loading Pariivartan Atelier Console...
          </p>
        </div>
      </div>
    );
  }

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#3B090E] text-[#FAEAD9]">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-[#CCA888]/25 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2.5">
          <BrandLotusIcon badge className="w-10 h-10" />
          <div>
            <p className="font-serif text-xl font-semibold text-[#FFFBF0] leading-none">
              Pariivartan
            </p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#CCA888] mt-1">
              Atelier Admin
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1 text-[#FAEAD9]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href ||
                (item.href === "/admin/products" &&
                  pathname.startsWith("/admin/products/") &&
                  pathname !== "/admin/products/new");

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 text-sm rounded-sm transition-colors",
                active
                  ? "bg-[#500E14] text-[#FFFBF0] border border-[#CCA888]/45 font-medium"
                  : "text-[#FAEAD9]/80 hover:bg-[#500E14]/60 hover:text-[#FFFBF0]"
              )}
            >
              <Icon className="w-4 h-4 text-[#CCA888] shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Footer */}
      <div className="p-4 border-t border-[#CCA888]/20 space-y-2.5 bg-[#2E060A]">
        <div className="text-[11px] text-[#FAEAD9]/70">
          <p className="text-[#CCA888] uppercase tracking-wider text-[10px]">
            Session Mode
          </p>
          <p className="mt-0.5 truncate font-medium text-[#FFFBF0]">
            {session.mode === "authenticated"
              ? session.actor || "Authenticated Admin"
              : "Local Dev Preview"}
          </p>
        </div>

        <Link
          href="/"
          className="w-full py-2 px-3 bg-[#500E14] hover:bg-[#66121A] border border-[#CCA888]/35 text-[#FFFBF0] text-xs font-medium rounded-sm flex items-center justify-center gap-2 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#CCA888]" />
          View Storefront
        </Link>

        {session.mode === "authenticated" && (
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-2 px-3 border border-[#CCA888]/25 text-[#FAEAD9]/85 hover:text-[#FFFBF0] text-xs rounded-sm flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBF4E8] text-[#240F07] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#CCA888]/40 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-[#240F07]/50"
          />
          <aside className="relative z-10 w-64 h-full shadow-lg">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-[#FFFBF0] border-b border-[#CCA888]/45 px-4 sm:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-1.5 border border-[#CCA888]/60 rounded-sm text-[#240F07]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#240F07] truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs sm:text-sm text-[#240F07]/65 truncate">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {actions && <div className="flex items-center gap-2.5 shrink-0">{actions}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
