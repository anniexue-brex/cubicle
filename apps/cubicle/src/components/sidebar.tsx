"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { MainMenu } from "./main-menu";

export function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen flex-shrink-0 flex-col justify-between fixed top-0 pb-4 items-center hidden md:flex z-50 transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]",
        "bg-background border-r border-border",
        isExpanded ? "w-[200px]" : "w-[52px]",
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <Link
        href="/overview"
        className={cn(
          "flex items-center h-[48px] flex-shrink-0 transition-all duration-200 border-b border-border",
          isExpanded ? "px-4 w-full" : "w-[52px] justify-center",
        )}
      >
        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-medium text-primary flex-shrink-0">
          C
        </div>
        {isExpanded && (
          <span className="ml-2.5 text-xs font-bold whitespace-nowrap">
            Cubicle
          </span>
        )}
      </Link>

      <div className="flex flex-col w-full flex-1">
        <MainMenu isExpanded={isExpanded} />
      </div>
    </aside>
  );
}
