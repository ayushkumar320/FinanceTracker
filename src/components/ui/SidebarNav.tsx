"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";

interface Item {
  href: string;
  label: string;
  badge?: string;
}

const nav: Item[] = [
  {href: "/", label: "Dashboard"},
  {href: "/tasks", label: "Tasks"},
  {href: "/expenses", label: "Expenses"},
  {href: "/budget", label: "Budget"},
  {href: "/goals", label: "Goals"},
  {href: "/insights", label: "Insights"},
];

export function SidebarNav({onNavigate}: {onNavigate?: () => void}) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 overflow-y-auto py-4">
      <ul className="px-2 space-y-1">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={`group flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium border border-transparent hover:border-border/60 hover:bg-elevate/80 transition-colors ${
                  active
                    ? "bg-elevate/90 border-border text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="badge opacity-80 group-hover:opacity-100">
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
