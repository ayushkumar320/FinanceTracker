"use client";
import ThemeToggle from "@/components/theme/ThemeToggle";
import Link from "next/link";
import {SidebarNav} from "@/components/ui/SidebarNav";

export default function LayoutClient({children}: {children: React.ReactNode}) {
  return (
    <div className="flex min-h-screen w-full">
      <aside className="hidden md:flex md:flex-col w-60 shrink-0 border-r border-border/60 bg-elevate/40 backdrop-blur-xl supports-[backdrop-filter]:bg-elevate/30">
        <div className="h-16 flex items-center px-5 border-b border-border/50">
          <span className="text-lg font-semibold tracking-tight">
            Financify
          </span>
        </div>
        <SidebarNav />
        <div className="mt-auto p-4 text-xs text-muted-foreground/70">
          <p>v0.1.0 experimental</p>
        </div>
      </aside>
      <div className="flex flex-col flex-1 min-w-0">
        <header className="h-16 flex items-center gap-3 px-4 md:px-6 border-b border-border/60 bg-elevate/50 backdrop-blur-xl supports-[backdrop-filter]:bg-elevate/30 sticky top-0 z-40">
          <button
            className="md:hidden inline-flex items-center rounded-md px-3 py-2 text-sm bg-elevate hover:bg-elevate-hover border border-border/60"
            type="button"
            onClick={() => {
              const el = document.getElementById("mobile-drawer");
              el?.classList.toggle("hidden");
            }}
          >
            Menu
          </button>
          <Link href="/" className="md:hidden font-semibold">
            Financify
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 w-full px-4 md:px-8 py-8 space-y-8">
          {children}
        </main>
      </div>
      {/* Mobile drawer */}
      <div id="mobile-drawer" className="hidden fixed inset-0 z-50 md:hidden">
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() =>
            document.getElementById("mobile-drawer")?.classList.add("hidden")
          }
        ></div>
        <div className="relative w-64 h-full bg-background border-r border-border/60 flex flex-col">
          <div className="h-16 flex items-center px-5 border-b border-border/50 justify-between">
            <span className="text-lg font-semibold tracking-tight">
              Financify
            </span>
            <button
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={() =>
                document
                  .getElementById("mobile-drawer")
                  ?.classList.add("hidden")
              }
            >
              Close
            </button>
          </div>
          <SidebarNav
            onNavigate={() =>
              document.getElementById("mobile-drawer")?.classList.add("hidden")
            }
          />
        </div>
      </div>
    </div>
  );
}
