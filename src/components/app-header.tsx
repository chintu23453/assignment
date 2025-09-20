"use client";

import { SearchInput } from "@/components/search-input";
import { AddContactDialog } from './add-contact-dialog';
import { Contact } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-4">
         <Contact className="h-6 w-6 text-primary" />
         <h1 className="font-headline text-xl font-bold text-primary hidden sm:block">ContactSync</h1>
        <div className="hidden sm:block">
          <SearchInput />
        </div>
      </div>
      <div className="sm:hidden">
        <SearchInput />
      </div>
      <AddContactDialog />
    </header>
  );
}
