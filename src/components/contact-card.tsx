
"use client";

import { useTransition, useRef, useState, MouseEvent } from 'react';
import type { Contact } from '@/lib/types';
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

function stringToHslColor(str: string, s: number, l: number): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = hash % 360;
  return `hsl(${h}, ${s}%, ${l}%)`;
}

export function ContactCard({ contact }: { contact: Contact }) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});
  const bgColor = stringToHslColor(contact.id, 20, 10);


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

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = (y - height / 2) / -10;
    const rotateY = (x - width / 2) / 20;

    const spotlightX = (x / width) * 100;
    const spotlightY = (y / height) * 100;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      '--spotlight-x': `${spotlightY}%`,
      '--spotlight-y': `${spotlightX}%`,
    });
  };

  const onMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
    });
  };

  return (
    <div
      ref={cardRef}
      className="group relative w-[340px] h-[220px] sm:w-[320px] sm:h-[220px] shrink-0 rounded-3xl transition-transform duration-300 ease-out"
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div 
        className="absolute inset-0 rounded-3xl border border-white/10 p-6 flex flex-col justify-between transition-all duration-300 ease-out group-hover:border-primary/30"
        style={{ backgroundColor: bgColor }}
      >
        
        {/* Spotlight Effect */}
        <div 
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: 'radial-gradient(400px at var(--spotlight-y) var(--spotlight-x), rgba(235, 94, 9, 0.15), transparent 60%)',
          }}
        />

        <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
             <Avatar className="h-16 w-16 text-xl border-4 border-background ring-2 ring-primary/50 transition-transform duration-300 group-hover:scale-110">
               <AvatarImage src={`https://api.dicebear.com/8.x/persona/svg?seed=${contact.email}`} alt={contact.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-bold">{initials}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-headline text-xl font-semibold text-white">{contact.name}</h3>
              <p className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
                <Calendar size={12} />Added {format(new Date(contact.createdAt), "do MMM yyyy")}
              </p>
            </div>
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
        
        <div className="space-y-3 border-t border-white/10 pt-4">
           <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 flex-shrink-0 text-primary/70" />
            <a href={`mailto:${contact.email}`} className="truncate hover:text-primary transition-colors">{contact.email}</a>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 flex-shrink-0 text-primary/70" />
            <a href={`tel:${contact.phone}`} className="truncate hover:text-primary transition-colors">{contact.phone}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
