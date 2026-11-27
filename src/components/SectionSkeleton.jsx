export default function SectionSkeleton({ id, variant = 'cards' }) {
  return (
    <section id={id} className={`section-skeleton section-skeleton-${variant}`} aria-hidden="true">
      <div className="skeleton-container">
        <span className="skeleton-line skeleton-eyebrow" />
        <span className="skeleton-line skeleton-heading" />
        {variant === 'cards' && <div className="skeleton-card-grid"><span /><span /><span /></div>}
        {variant === 'timeline' && <div className="skeleton-timeline"><span /><span /><span /></div>}
        {variant === 'form' && <div className="skeleton-form"><span /><span /><span /></div>}
      </div>
    </section>
  )
}
