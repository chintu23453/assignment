import { Suspense } from 'react';
import { getContacts } from '@/lib/db';
import { ContactForm } from '@/components/contact-form';
import { ContactList } from '@/components/contact-list';
import { PaginationControls } from '@/components/pagination-controls';
import { Skeleton } from '@/components/ui/skeleton';
import { Contact, Users } from 'lucide-react';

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
    <main className="container mx-auto px-4 py-8 md:py-16">
      <div className="relative isolate mb-12 text-center overflow-hidden bg-gradient-to-br from-primary via-accent to-secondary rounded-2xl p-8 md:p-16 animate-in fade-in-0 duration-1000">
         <div className="absolute -bottom-24 -left-12 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay"></div>
         <div className="absolute -top-24 -right-12 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay"></div>
        <Contact className="mx-auto h-16 w-16 text-primary-foreground mb-4 opacity-80" />
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-primary-foreground drop-shadow-lg">
          ContactSync
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/90 font-body">
          Your friendly neighborhood contact manager.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        <section className="animate-in slide-in-from-left-12 duration-700">
          <div className="sticky top-8">
            <ContactForm />
          </div>
        </section>

        <section className="animate-in slide-in-from-right-12 duration-700">
          <div className="flex items-center gap-3 mb-8">
            <Users className="h-8 w-8 text-primary" />
            <h2 className="font-headline text-3xl font-semibold tracking-tight">
              Your Contacts
            </h2>
          </div>
          <Suspense key={currentPage} fallback={<ContactListSkeleton />}>
            <ContactsDataWrapper currentPage={currentPage} pageSize={pageSize} />
          </Suspense>
        </section>
      </div>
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
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="p-6 border rounded-xl bg-card flex items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
