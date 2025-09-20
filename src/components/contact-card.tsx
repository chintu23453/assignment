"use client";

import { useTransition } from 'react';
import type { Contact } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Mail, Phone, Calendar } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { deleteContact } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export function ContactCard({ contact }: { contact: Contact }) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteContact(contact.id);
      if (result.success) {
        toast({
          title: 'Success',
          description: result.message,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    });
  };
  
  const initials = contact.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <Card 
      className="group w-full animate-in fade-in-0 scale-95 duration-500 ease-out bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30"
    >
      <div className="absolute inset-0 transition-all duration-500 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-primary/10 to-transparent" />
      <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left relative">
        <Avatar className="h-20 w-20 text-2xl border-4 border-background ring-2 ring-primary/50 transition-transform duration-300 group-hover:scale-110">
           <AvatarImage src={`https://api.dicebear.com/8.x/persona/svg?seed=${contact.email}`} alt={contact.name} />
          <AvatarFallback className="bg-primary/10 text-primary font-bold">{initials}</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-headline text-xl font-semibold text-white">{contact.name}</h3>
              <p className="flex items-center justify-center sm:justify-start gap-1.5 pt-1 text-xs text-muted-foreground">
                <Calendar size={12} />Added on {format(new Date(contact.createdAt), "do MMM yyyy")}
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive flex-shrink-0 h-8 w-8" aria-label={`Delete contact ${contact.name}`}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the contact for <span className="font-semibold">{contact.name}</span>.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} disabled={isPending} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    {isPending ? 'Deleting...' : 'Delete'}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          
          <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
             <div className="flex items-center justify-center sm:justify-start gap-3 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 flex-shrink-0 text-primary/70" />
              <a href={`mailto:${contact.email}`} className="truncate hover:text-primary transition-colors">{contact.email}</a>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3 text-sm text-muted-foreground">
              <Phone className="h-4 w-4 flex-shrink-0 text-primary/70" />
              <a href={`tel:${contact.phone}`} className="truncate hover:text-primary transition-colors">{contact.phone}</a>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
