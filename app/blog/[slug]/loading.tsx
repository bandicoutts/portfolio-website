import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Skeleton } from '@/components/ui/skeleton'

export default function BlogPostLoading() {
  return (
    <>
      <Navigation />
      <main className="plain-page">
        <article className="article-page">
          <div className="article-page__meta">
            <Skeleton className="skeleton-line skeleton-line--w20" />
            <Skeleton className="skeleton-line skeleton-line--w20" />
          </div>
          <Skeleton className="skeleton-line skeleton-line--h10 skeleton-line--w75" />
          <div className="skeleton-list">
            <Skeleton className="skeleton-line skeleton-line--w100" />
            <Skeleton className="skeleton-line skeleton-line--w100" />
            <Skeleton className="skeleton-line skeleton-line--w83" />
            <Skeleton className="skeleton-line skeleton-line--w100" />
            <Skeleton className="skeleton-line skeleton-line--w80" />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
