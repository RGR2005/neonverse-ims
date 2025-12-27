import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-muted",
        "before:absolute before:inset-0 before:-translate-x-full",
        "before:animate-[shimmer_2s_infinite]",
        "before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent",
        className
      )}
      {...props}
    />
  );
}

// Card skeleton for dashboard stats
function SkeletonCard({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-card border border-border/50 p-6 space-y-4",
        className
      )}
      {...props}
    >
      <Skeleton className="w-12 h-12 rounded-xl" />
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-4 w-28" />
    </div>
  );
}

// List item skeleton
function SkeletonListItem({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl bg-muted/30",
        className
      )}
      {...props}
    >
      <Skeleton className="w-10 h-10 rounded-lg flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <Skeleton className="h-6 w-20 rounded-full" />
    </div>
  );
}

// Profile/Hero skeleton
function SkeletonProfile({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-card to-secondary/5 border border-border/50 p-8",
        className
      )}
      {...props}
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        <Skeleton className="w-24 h-24 lg:w-28 lg:h-28 rounded-2xl" />
        <div className="flex-1 space-y-4">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-10 w-72" />
          <div className="flex flex-wrap gap-4">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
        <Skeleton className="h-10 w-32 rounded-md" />
      </div>
    </div>
  );
}

// Section skeleton with header and items
function SkeletonSection({ 
  itemCount = 3, 
  className, 
  ...props 
}: React.HTMLAttributes<HTMLDivElement> & { itemCount?: number }) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-card border border-border/50 overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="p-6 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="p-4 space-y-3">
        {Array.from({ length: itemCount }).map((_, i) => (
          <SkeletonListItem key={i} />
        ))}
      </div>
    </div>
  );
}

export { 
  Skeleton, 
  SkeletonCard, 
  SkeletonListItem, 
  SkeletonProfile, 
  SkeletonSection 
};
