import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { NAV_LINKS, INFO } from '../data/portfolio'

const Navbar = () => {
  const navRef = useRef(null)
  const drawerRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.set(nav, { backgroundColor: 'rgba(253,251,242,0)' })

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: '80px top',
      onUpdate: (self) => {
        const p = self.progress
        gsap.set(nav, {
          backgroundColor: `rgba(253,251,242,${p})`,
          boxShadow: p > 0.6
            ? '0 1px 0 rgba(202,171,103,0.35)'
            : '0 1px 0 rgba(202,171,103,0)',
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => {
      if (t.vars?.trigger === document.body) t.kill()
    })
  }, [])

  useEffect(() => {
    const drawer = drawerRef.current
    if (!drawer) return

    if (menuOpen) {
      gsap.fromTo(
        drawer,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out' }
      )
    } else {
      gsap.to(drawer, { height: 0, opacity: 0, duration: 0.3, ease: 'power3.in' })
    }
  }, [menuOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      gsap.to(window, {
        duration: 0.2,
        scrollTo: { y: target, offsetY: 80 },
        ease: 'power3.inOut',
      })
    }
  }

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-100 transition-none"
      style={{ willChange: 'background-color' }}
    >
      <nav className="mx-auto flex h-16 max-w-[1700px] items-center justify-between px-6 sm:px-10 lg:px-12">

        <a
          href="#"
          onClick={(e) => handleNavClick(e, 'body')}
          className="font-hamiba text-2xl text-[#242424] tracking-tight select-none"
        >
          BSM
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className="group relative font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#242424]/70 transition-colors duration-300 hover:text-[#5288c5]"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#5288c5] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={`mailto:${INFO.email}`}
            className="hidden md:inline-flex items-center gap-2 border border-[#CAAB67] px-4 py-1.5 font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#242424] transition-all duration-300 hover:bg-[#5288c5] hover:border-[#5288c5] hover:text-white"
          >
            Hire me
          </a>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden relative flex h-9 w-9 flex-col items-center justify-center gap-1.25"
          >
            <span
              className={`block h-px w-6 bg-[#242424] origin-center transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span
              className={`block h-px w-6 bg-[#242424] transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-px w-6 bg-[#242424] origin-center transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        ref={drawerRef}
        className="overflow-hidden md:hidden"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="border-t border-[#CAAB67]/40 bg-[#fdfbf2] px-6 py-6">
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className="font-space-mono text-sm tracking-[0.2em] uppercase text-[#242424]/70 transition-colors hover:text-[#5288c5]"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={`mailto:${INFO.email}`}
                className="inline-flex items-center gap-2 border border-[#CAAB67] px-4 py-2 font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#242424] transition-all duration-300 hover:bg-[#5288c5] hover:border-[#5288c5] hover:text-white"
              >
                Hire me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}

export default Navbar
