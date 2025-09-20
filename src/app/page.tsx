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
  const pageSize = 10;

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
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

  return (
    <>
      <ContactList contacts={contacts} />
      {(currentPage > 1 || hasMore) && (
        <PaginationControls hasMore={hasMore} currentPage={currentPage} />
      )}
    </>
  );
}
