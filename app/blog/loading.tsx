import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BlogPageSkeleton } from '@/components/ui/skeleton'

export default function BlogLoading() {
  return (
    <>
      <Navigation />
      <main className="plain-page">
        <section className="plain-page__inner">
          <span className="plain-page__kicker">Notes</span>
          <h1>Notes</h1>
          <p>Loading any published notes.</p>
          <BlogPageSkeleton />
        </section>
      </main>
      <Footer />
    </>
  )
}
