export default function SectionHeading({ eyebrow, title, children }) {
  return <div className="mb-10 max-w-2xl"><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2>{children && <p className="mt-4 leading-7 text-muted">{children}</p>}</div>
}
