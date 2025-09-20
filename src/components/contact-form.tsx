"use client";

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { addContact } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, PlusCircle } from 'lucide-react';
import type { ContactFormProps } from '@/lib/types';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" aria-disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle />}
      {pending ? 'Adding Contact...' : 'Add Contact'}
    </Button>
  );
}

export function ContactForm({ setOpen }: ContactFormProps) {
  const [state, dispatch, isPending] = useActionState(addContact, { message: null, errors: null });
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({
          variant: "destructive",
          title: "Validation Error",
          description: state.message,
        });
      } else {
        toast({
          className: "bg-accent text-accent-foreground border-0",
          title: 'Success!',
          description: state.message,
        });
        formRef.current?.reset();
        if (setOpen) {
          setOpen(false);
        }
      }
    }
  }, [state, toast, setOpen]);

  return (
    <form ref={formRef} action={dispatch} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" placeholder="John Doe" required aria-describedby="name-error" />
        {state.errors?.name && <p id="name-error" className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required aria-describedby="email-error" />
        {state.errors?.email && <p id="email-error" className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input id="phone" name="phone" placeholder="1234567890" required aria-describedby="phone-error"/>
        {state.errors?.phone && <p id="phone-error" className="text-sm font-medium text-destructive">{state.errors.phone[0]}</p>}
      </div>
      <DialogFooter className="pt-4">
        <SubmitButton />
      </DialogFooter>
    </form>
  );
}
