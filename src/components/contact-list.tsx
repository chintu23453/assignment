
import type { Contact } from "@/lib/types";
import { ContactCard } from "./contact-card";
import { ListX } from "lucide-react";

export function ContactList({ contacts }: { contacts: Contact[] }) {
  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/10 bg-white/5 py-24 text-center text-muted-foreground flex-1">
        <ListX className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="font-headline text-2xl font-semibold text-white">No Contacts Found</h3>
        <p className="font-body mt-2">Try adjusting your search or add a new contact.</p>
      </div>
    );
  }
  
  return (
    <div className="flex-1 w-full flex items-center justify-start overflow-x-auto p-8 md:p-12">
      <div className="flex gap-8">
        {contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))}
      </div>
    </div>
  );
}
