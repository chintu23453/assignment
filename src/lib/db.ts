import 'server-only';
import type { Contact } from './types';

// Simulate a database table
let contacts: Contact[] = [];

// Seed the database with some sample data
function seedData() {
    if (contacts.length > 0) return;

    const sampleData: Omit<Contact, 'id' | 'createdAt'>[] = [
        { name: 'Alice Johnson', email: 'alice.j@example.com', phone: '1234567890' },
        { name: 'Bob Williams', email: 'bob.w@example.com', phone: '2345678901' },
        { name: 'Charlie Brown', email: 'charlie.b@example.com', phone: '3456789012' },
        { name: 'Diana Miller', email: 'diana.m@example.com', phone: '4567890123' },
        { name: 'Ethan Davis', email: 'ethan.d@example.com', phone: '5678901234' },
        { name: 'Fiona Garcia', email: 'fiona.g@example.com', phone: '6789012345' },
        { name: 'George Rodriguez', email: 'george.r@example.com', phone: '7890123456' },
        { name: 'Hannah Martinez', email: 'hannah.m@example.com', phone: '8901234567' },
        { name: 'Ian Hernandez', email: 'ian.h@example.com', phone: '9012345678' },
        { name: 'Jane Lopez', email: 'jane.l@example.com', phone: '0123456789' },
        { name: 'Kevin Gonzalez', email: 'kevin.g@example.com', phone: '1122334455' },
        { name: 'Laura Wilson', email: 'laura.w@example.com', phone: '2233445566' },
        { name: 'Mason Anderson', email: 'mason.a@example.com', phone: '3344556677' },
        { name: 'Nora Thomas', email: 'nora.t@example.com', phone: '4455667788' },
        { name: 'Oscar Taylor', email: 'oscar.t@example.com', phone: '5566778899' },
    ];

    contacts = sampleData.map((contact, index) => ({
        ...contact,
        id: `contact-${Date.now()}-${index}`,
        createdAt: new Date(Date.now() - (sampleData.length - index) * 1000 * 60 * 60 * 24), // Stagger creation times by day
    }));
}

seedData();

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
