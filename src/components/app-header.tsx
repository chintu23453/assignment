"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { SearchInput } from "@/components/search-input";
import { Contact } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex items-center gap-2 md:hidden">
        <Contact className="h-6 w-6 text-primary" />
        <h1 className="font-headline text-xl font-bold text-primary">ContactSync</h1>
      </div>
      <div className="ml-auto">
        <SearchInput />
      </div>
    </header>
  );
}
