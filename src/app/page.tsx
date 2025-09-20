import { Suspense } from 'react';
import { getContacts } from '@/lib/db';
import { ContactForm } from '@/components/contact-form';
import { ContactList } from '@/components/contact-list';
import { PaginationControls } from '@/components/pagination-controls';
import { Skeleton } from '@/components/ui/skeleton';

export default async function Home({
  searchParams,
}: {
  searchParams?: {
    page?: string;
  };
}) {
  const currentPage = Number(searchParams?.page) || 1;
  const pageSize = 10;

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-primary">
          ContactSync
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground font-body">
          Your friendly neighborhood contact manager.
        </p>
      </div>

      <section className="mb-12">
        <ContactForm />
      </section>

      <section>
        <h2 className="font-headline text-3xl font-semibold tracking-tight text-center mb-8">
          Your Contacts
        </h2>
        <Suspense key={currentPage} fallback={<ContactListSkeleton />}>
          <ContactsDataWrapper currentPage={currentPage} pageSize={pageSize} />
        </Suspense>
      </section>
    </main>
  );
}

async function ContactsDataWrapper({ currentPage, pageSize }: { currentPage: number; pageSize: number }) {
  const { contacts, hasMore } = await getContacts(currentPage, pageSize);
  
  return (
    <>
      <ContactList contacts={contacts} />
      {(currentPage > 1 || hasMore) && (
        <PaginationControls hasMore={hasMore} currentPage={currentPage} />
      )}
    </>
  );
}

function ContactListSkeleton() {
  return (
    <div className="w-full max-w-lg mx-auto space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="p-6 border rounded-lg bg-card">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-48" />
            </div>
            <Skeleton className="h-8 w-8 rounded-md" />
          </div>
          <div className="mt-4 space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}
