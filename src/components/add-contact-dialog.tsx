"use client"

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/contact-form';
import { UserPlus } from 'lucide-react';

export function AddContactDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="w-full justify-start">
          <UserPlus />
          Add New Contact
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl flex items-center gap-2">
            <UserPlus className="h-6 w-6 text-primary" />
            Add New Contact
          </DialogTitle>
          <DialogDescription>
            Enter the details below to save a new contact.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <ContactForm setOpen={setOpen}/>
        </div>
      </DialogContent>
    </Dialog>
  );
}
