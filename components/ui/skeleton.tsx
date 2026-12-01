export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`} />
}

export function BlogPostSkeleton() {
  return (
    <div className="skeleton-list">
      <div className="skeleton-meta">
        <Skeleton className="skeleton-line skeleton-line--w24" />
        <Skeleton className="skeleton-line skeleton-line--w20" />
      </div>
      <Skeleton className="skeleton-line skeleton-line--h8 skeleton-line--w75" />
      <Skeleton className="skeleton-line skeleton-line--w100" />
      <Skeleton className="skeleton-line skeleton-line--w83" />
    </div>
  )
}

export function BlogPageSkeleton() {
  return (
    <div className="skeleton-list skeleton-list--loose">
      {[1, 2, 3].map(i => (
        <BlogPostSkeleton key={i} />
      ))}
    </div>
  )
}
