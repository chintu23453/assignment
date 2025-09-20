
import { Suspense } from 'react';
import { getContacts } from '@/lib/db';
import { ContactList } from '@/components/contact-list';
import { PaginationControls } from '@/components/pagination-controls';
import { ContactListSkeleton } from '@/components/contact-list-skeleton';

export default async function Home({
  searchParams,
}: {
  searchParams?: {
    page?: string;
    q?: string;
  };
}) {
  const currentPage = Number(searchParams?.page) || 1;
  const query = searchParams?.q || '';
  const pageSize = 12;

  return (
    <div className="flex-1 w-full">
      <Suspense key={`${currentPage}-${query}`} fallback={<ContactListSkeleton />}>
        <ContactsDataWrapper
          currentPage={currentPage}
          pageSize={pageSize}
          query={query}
        />
      </Suspense>
    </div>
  );
}

async function ContactsDataWrapper({
  currentPage,
  pageSize,
  query,
}: {
  currentPage: number;
  pageSize: number;
  query: string;
}) {
  const { contacts, hasMore } = await getContacts(currentPage, pageSize, query);

  if (contacts.length === 0 && !query) {
    return (
       <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <h2 className="font-headline text-3xl font-bold text-white">Your Contact List is Empty</h2>
        <p className="text-muted-foreground mt-4 max-w-md">
          Start building your network by adding your first contact. Click the "Add Contact" button to begin.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col">
      <ContactList contacts={contacts} />
      {(currentPage > 1 || hasMore) && (
        <div className="py-8">
          <PaginationControls hasMore={hasMore} currentPage={currentPage} />
        </div>
      )}
    </div>
  );
}
