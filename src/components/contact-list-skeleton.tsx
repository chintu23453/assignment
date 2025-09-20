
import { Skeleton } from '@/components/ui/skeleton';

export function ContactListSkeleton() {
  return (
    <div className="w-full p-8 md:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="w-[320px] h-[220px] shrink-0 rounded-3xl bg-white/5 border border-white/10 p-6">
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
