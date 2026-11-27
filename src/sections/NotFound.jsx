import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  const homeUrl = import.meta.env.BASE_URL
  useEffect(() => {
    document.title = 'Page not found — Gunta Raju Babu'
    return () => { document.title = 'Gunta Raju Babu — Developer Portfolio' }
  }, [])

  return (
    <main className="not-found-page">
      <a href={homeUrl} className="brand" aria-label="Gunta Raju Babu home"><span className="brand-mark">R</span><span>raju<span className="brand-dot">.</span></span></a>
      <div className="not-found-content">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>Looks like this<br /><span className="serif-accent">page wandered off.</span></h1>
        <p className="text-muted">The page you requested isn’t here. Head back to the portfolio homepage.</p>
        <a href={homeUrl} className="button"><ArrowLeft size={16} /> Back to home <ArrowUpRight size={14} /></a>
      </div>
      <p className="not-found-footer">Gunta Raju Babu · Developer Portfolio</p>
    </main>
  )
}
