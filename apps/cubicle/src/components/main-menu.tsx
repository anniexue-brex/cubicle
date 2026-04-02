"use client";

import { cn } from "@/lib/utils";
import { LayoutDashboard, List, LayoutGrid, Palette, Shield } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const icons = {
  "/overview": () => <LayoutDashboard size={16} />,
  "/transactions": () => <List size={16} />,
  "/atlas": () => <Shield size={16} />,
  "/components": () => <LayoutGrid size={16} />,
  "/themes": () => <Palette size={16} />,
} as const;

type NavItem = { path: string; name: string };

const sections: { label: string; items: NavItem[] }[] = [
  {
    label: "Pages",
    items: [
      { path: "/overview", name: "Dashboard" },
      { path: "/transactions", name: "Table" },
      { path: "/atlas", name: "Atlas" },
    ],
  },
  {
    label: "Resources",
    items: [
      { path: "/components", name: "Components" },
      { path: "/themes", name: "Themes" },
    ],
  },
];

function Item({
  item,
  isActive,
  isExpanded,
}: {
  item: NavItem;
  isActive: boolean;
  isExpanded: boolean;
}) {
  const Icon = icons[item.path as keyof typeof icons];

  return (
    <Link href={item.path} className="group">
      <div className="relative">
        <div
          className={cn(
            "border border-transparent h-[32px] transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ml-[8px] mr-[8px]",
            isActive &&
              "bg-[#f7f7f7] dark:bg-[#131313] border-[#e6e6e6] dark:border-[#1d1d1d]",
            isExpanded ? "w-[calc(100%-16px)]" : "w-[36px]",
          )}
        />

        <div className="absolute top-0 left-[8px] w-[36px] h-[32px] flex items-center justify-center dark:text-[#666666] text-black group-hover:!text-primary pointer-events-none">
          <div className={cn(isActive && "dark:!text-white")}>
            <Icon />
          </div>
        </div>

        {isExpanded && (
          <div className="absolute top-0 left-[44px] right-[4px] h-[32px] flex items-center pointer-events-none">
            <span
              className={cn(
                "text-xs font-medium transition-opacity duration-200 ease-in-out text-[#666] group-hover:text-primary",
                "whitespace-nowrap overflow-hidden",
                isActive && "text-primary",
              )}
            >
              {item.name}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

function SectionLabel({ label, isExpanded }: { label: string; isExpanded: boolean }) {
  if (!isExpanded) return <div className="h-4" />;

  return (
    <div className="px-4 pb-0.5 pt-1.5">
      <span className="text-[9px] font-medium uppercase tracking-wider text-[#999]">
        {label}
      </span>
    </div>
  );
}

export function MainMenu({ isExpanded = false }: { isExpanded?: boolean }) {
  const pathname = usePathname();

  return (
    <div className="mt-4 w-full">
      <nav className="w-full flex flex-col gap-3">
        {sections.map((section) => (
          <div key={section.label}>
            <SectionLabel label={section.label} isExpanded={isExpanded} />
            <div className="flex flex-col gap-1">
              {section.items.map((item) => (
                <Item
                  key={item.path}
                  item={item}
                  isActive={pathname === item.path}
                  isExpanded={isExpanded}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}
