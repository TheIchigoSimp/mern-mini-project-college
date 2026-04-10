export function PostSkeleton() {
  return (
    <div className="bg-surface-container-high rounded-md p-4 space-y-3 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-sm bg-surface-container" />
        <div className="space-y-1.5">
          <div className="w-24 h-3 rounded-sm bg-surface-container" />
          <div className="w-16 h-2.5 rounded-sm bg-surface-container" />
        </div>
      </div>
      <div className="w-3/4 h-4 rounded-sm bg-surface-container" />
      <div className="w-full h-12 rounded-sm bg-surface-container" />
      <div className="flex gap-2">
        <div className="w-14 h-5 rounded-sm bg-surface-container" />
        <div className="w-14 h-5 rounded-sm bg-surface-container" />
        <div className="w-14 h-5 rounded-sm bg-surface-container" />
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center gap-5">
        <div className="w-24 h-24 rounded-sm bg-surface-container" />
        <div className="space-y-2">
          <div className="w-32 h-5 rounded-sm bg-surface-container" />
          <div className="w-48 h-3 rounded-sm bg-surface-container" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-16 rounded-md bg-surface-container" />
        ))}
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-surface-container-high rounded-md p-4 space-y-2 animate-pulse">
      <div className="w-full h-4 rounded-sm bg-surface-container" />
      <div className="w-3/4 h-3 rounded-sm bg-surface-container" />
      <div className="flex gap-2 mt-2">
        <div className="w-12 h-4 rounded-sm bg-surface-container" />
        <div className="w-12 h-4 rounded-sm bg-surface-container" />
      </div>
    </div>
  );
}
