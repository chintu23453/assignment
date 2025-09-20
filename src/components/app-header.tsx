"use client";

import { SearchInput } from "@/components/search-input";
import { AddContactDialog } from './add-contact-dialog';
import { Contact } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-20 w-full items-center justify-between border-b border-white/10 bg-background/30 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
         <div className="rounded-lg bg-primary/10 p-2 text-primary ring-1 ring-inset ring-primary/20">
           <Contact className="h-6 w-6" />
         </div>
         <h1 className="font-headline text-xl font-bold text-white hidden sm:block">ContactSync</h1>
      </div>
      <div className="flex items-center gap-4">
        <SearchInput />
        <AddContactDialog />
      </div>
    </header>
  );
}
