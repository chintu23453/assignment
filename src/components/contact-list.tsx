import type { Contact } from "@/lib/types";
import { ContactCard } from "./contact-card";

export function ContactList({ contacts }: { contacts: Contact[] }) {
  if (contacts.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg">
        <p className="font-body">No contacts found.</p>
        <p className="text-sm">Add one using the form above to get started!</p>
      </div>
    );
  }
  
  return (
    <div className="w-full max-w-lg mx-auto space-y-4">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  );
}
