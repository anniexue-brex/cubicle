"use client";

import {
  Search,
  Sun,
  Moon,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="z-50 px-4 md:border-b h-[48px] flex justify-between items-center top-0 bg-background">
      <Button
        variant="outline"
        className="relative min-w-[250px] w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-40 lg:w-64 border-0 p-0 hover:bg-transparent font-normal hidden md:flex"
        onClick={() => setOpen(true)}
      >
        <Search size={14} className="mr-1.5" />
        <span>Search</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 hidden h-5 select-none items-center justify-center gap-0.5 rounded-[2px] border border-border/50 bg-muted/50 px-1.5 text-[10px] text-muted-foreground/70 sm:inline-flex">
          <span className="text-[10px] leading-none">⌘</span>
          <span className="leading-none">K</span>
        </kbd>
      </Button>

      <div className="flex items-center ml-auto">
        <ThemeToggle />
      </div>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem>
              <span className="text-muted-foreground">Go to page</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              <span>Dashboard</span>
            </CommandItem>
            <CommandItem>
              <span className="text-muted-foreground">Go to page</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              <span>Transactions</span>
            </CommandItem>
            <CommandItem>
              <span className="text-muted-foreground">Go to page</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              <span>Atlas</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Collection">
            <CommandItem>
              <span className="text-muted-foreground">Go to item</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              <span>Girl with a Pearl Earring</span>
              <span className="ml-auto text-xs text-muted-foreground">Painting</span>
            </CommandItem>
            <CommandItem>
              <span className="text-muted-foreground">Go to item</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              <span>Ode to a Nightingale</span>
              <span className="ml-auto text-xs text-muted-foreground">Poetry</span>
            </CommandItem>
            <CommandItem>
              <span className="text-muted-foreground">Go to item</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              <span>The Thinker</span>
              <span className="ml-auto text-xs text-muted-foreground">Sculpture</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </header>
  );
}
