import type { Contact } from "@/lib/types";
import { ContactCard } from "./contact-card";
import { ListX } from "lucide-react";

export function ContactList({ contacts }: { contacts: Contact[] }) {
  if (contacts.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-xl bg-card/50">
        <ListX className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="font-headline text-xl font-semibold">No Contacts Yet</h3>
        <p className="font-body mt-2">Add one using the form to get started!</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  );
}
