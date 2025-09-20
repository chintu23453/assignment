import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

export function ContactListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <Card key={i} className="w-full bg-white/5 border-white/10 rounded-2xl">
           <CardContent className="p-6 flex items-center gap-6">
            <Skeleton className="h-20 w-20 rounded-full bg-white/10" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-6 w-3/4 bg-white/10" />
              <Skeleton className="h-4 w-1/2 bg-white/10" />
              <div className="pt-2 space-y-2">
                <Skeleton className="h-4 w-full bg-white/10" />
                <Skeleton className="h-4 w-full bg-white/10" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
