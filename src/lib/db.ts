import 'server-only';
import type { Contact } from './types';

// Simulate a database table
let contacts: Contact[] = [];

// Simulate DB operations with artificial delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getContacts(page = 1, pageSize = 10): Promise<{ contacts: Contact[], hasMore: boolean }> {
    await delay(300);
    const sortedContacts = [...contacts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedContacts = sortedContacts.slice(start, end);
    const hasMore = sortedContacts.length > end;

    return { contacts: paginatedContacts, hasMore };
}

export async function addContact(data: Omit<Contact, 'id' | 'createdAt'>): Promise<Contact> {
    await delay(300);
    const newContact: Contact = {
        ...data,
        id: `contact-${Date.now()}-${Math.random()}`,
        createdAt: new Date(),
    };
    contacts.unshift(newContact); // Add to the beginning to appear first in sorted list
    return newContact;
}

export async function deleteContact(id: string): Promise<{ success: boolean }> {
    await delay(300);
    const initialLength = contacts.length;
    contacts = contacts.filter(contact => contact.id !== id);
    if (contacts.length < initialLength) {
        return { success: true };
    } else {
        throw new Error("Contact not found");
    }
}
