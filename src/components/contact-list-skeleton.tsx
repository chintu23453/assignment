
import { Skeleton } from '@/components/ui/skeleton';

export function ContactListSkeleton() {
  return (
    <div className="flex-1 w-full flex items-center justify-start overflow-x-auto p-8 md:p-12">
      <div className="flex gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="w-[340px] h-[220px] sm:w-[400px] sm:h-[240px] shrink-0 rounded-3xl bg-white/5 border border-white/10 p-6">
            <div className="flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-16 w-16 rounded-full bg-white/10" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-32 bg-white/10" />
                    <Skeleton className="h-4 w-40 bg-white/10" />
                  </div>
                </div>
                <Skeleton className="h-8 w-8 rounded-md bg-white/10" />
              </div>
              <div className="space-y-3 border-t border-white/10 pt-4">
                <Skeleton className="h-4 w-full bg-white/10" />
                <Skeleton className="h-4 w-5/6 bg-white/10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
