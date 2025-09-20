"use client";

import { useTransition } from 'react';
import type { Contact } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Mail, Phone, User, Calendar } from 'lucide-react';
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

  return (
    <Card className="w-full transition-shadow hover:shadow-lg animate-in fade-in-0 zoom-in-95 duration-300">
      <CardHeader className="flex flex-row items-start justify-between pb-4">
        <div>
          <CardTitle className="font-headline text-xl flex items-center gap-2"><User size={20} className="text-primary" />{contact.name}</CardTitle>
          <CardDescription className="flex items-center gap-2 pt-2 text-xs"><Calendar size={14} />Added on {format(new Date(contact.createdAt), "PPP")}</CardDescription>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive flex-shrink-0" aria-label={`Delete contact ${contact.name}`}>
              <Trash2 className="h-5 w-5" />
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
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Mail className="h-4 w-4 flex-shrink-0" />
          <a href={`mailto:${contact.email}`} className="truncate hover:text-primary transition-colors">{contact.email}</a>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Phone className="h-4 w-4 flex-shrink-0" />
          <a href={`tel:${contact.phone}`} className="truncate hover:text-primary transition-colors">{contact.phone}</a>
        </div>
      </CardContent>
    </Card>
  );
}
