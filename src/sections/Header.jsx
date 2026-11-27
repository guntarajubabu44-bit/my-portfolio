import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data/navigation'
import Container from '../components/Container'
import ThemeToggle from '../components/ThemeToggle'

function useActiveSection() {
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const updateActive = () => {
      const marker = window.innerHeight * 0.32
      let current = '#home'
      for (const item of navigation) {
        const section = document.querySelector(item.href)
        if (section && section.getBoundingClientRect().top <= marker) current = item.href
      }
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  return active
}

export default function Header({ theme, onToggle }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  return (
    <header className="site-header sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-xl">
      <Container className="flex h-[72px] items-center justify-between">
        <a href="#home" className="brand" aria-label="Gunta Raju Babu home" onClick={() => setOpen(false)}>
          <span className="brand-mark">R</span><span>raju<span className="brand-dot">.</span></span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <a className={`nav-link ${active === item.href ? 'nav-link-active' : ''}`} href={item.href} key={item.href} aria-current={active === item.href ? 'location' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggle} />
          <a href="#contact" className="button button-small hidden sm:inline-flex">Let’s talk <span aria-hidden="true">↗</span></a>
          <button type="button" className="icon-button lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </Container>
      <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-menu lg:hidden" hidden={!open}>
          {navigation.map((item) => (
            <a className={active === item.href ? 'mobile-link-active' : ''} key={item.href} href={item.href} aria-current={active === item.href ? 'location' : undefined} onClick={() => setOpen(false)}>
              {item.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
      </nav>
    </header>
  )
}
