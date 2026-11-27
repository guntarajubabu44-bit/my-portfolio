import { Suspense, useEffect, useRef, useState } from 'react'
import SectionSkeleton from './SectionSkeleton'

export default function DeferredSection({ id, variant, Section }) {
  const wrapperRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const element = wrapperRef.current
    if (!element) return undefined
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setShouldLoad(true)
        observer.disconnect()
      }
    }, { rootMargin: '500px 0px' })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapperRef} className="deferred-section">
      {shouldLoad ? <Suspense fallback={<SectionSkeleton id={id} variant={variant} />}><Section /></Suspense> : <SectionSkeleton id={id} variant={variant} />}
    </div>
  )
}
