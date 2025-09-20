"use client";

import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function PaginationControls({ hasMore, currentPage }: { hasMore: boolean; currentPage: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createPageURL = (pageNumber: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <Button asChild variant="outline" disabled={currentPage <= 1}>
        <Link href={createPageURL(currentPage - 1)} scroll={false}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Link>
      </Button>
      <span className="text-sm font-medium text-muted-foreground">
        Page {currentPage}
      </span>
      <Button asChild variant="outline" disabled={!hasMore}>
        <Link href={createPageURL(currentPage + 1)} scroll={false}>
          Next
          <ChevronRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
