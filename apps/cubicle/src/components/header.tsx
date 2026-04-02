"use client";

import { Search, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggle}>
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </Button>
  );
}

export function Header() {
  return (
    <header className="z-50 px-6 md:border-b h-[70px] flex justify-between items-center top-0 bg-background">
      <Button
        variant="outline"
        className="relative min-w-[250px] w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-40 lg:w-64 border-0 p-0 hover:bg-transparent font-normal hidden md:flex"
      >
        <Search size={18} className="mr-2" />
        <span>Find anything...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 border bg-accent px-1.5 text-[10px] font-medium sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <div className="flex items-center ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
