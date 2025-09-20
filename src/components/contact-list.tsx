import type { Contact } from "@/lib/types";
import { ContactCard } from "./contact-card";
import { ListX } from "lucide-react";

export function ContactList({ contacts }: { contacts: Contact[] }) {
  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed bg-card/50 py-24 text-center text-muted-foreground">
        <ListX className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="font-headline text-xl font-semibold">No Contacts Found</h3>
        <p className="font-body mt-2">Try adjusting your search or add a new contact.</p>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  );
}
