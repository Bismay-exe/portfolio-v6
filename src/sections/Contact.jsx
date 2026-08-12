// ─────────────────────────────────────────────────────────────
// src/sections/Contact.jsx
//
// Contact form section with parallax layers.
// Fixed: initial gsap.from() animations are now ScrollTrigger-based
// so they don't fire immediately on mount.
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { INFO } from '../data/portfolio'
import bgLeaves from '../assets/bg-leaves.webp'
import bgLeaves2 from '../assets/leaves4.webp'

// Note: ScrollTrigger is registered once in main.jsx

const Contact = () => {
  const sectionRef = useRef(null)
  const backgroundRef = useRef(null)
  const bluePanelRef = useRef(null)
  const japaneseRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {

      // ── Entry reveals (scroll-triggered, not on mount) ──
      gsap.from(backgroundRef.current, {
        opacity: 0,
        scale: 1.08,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from(bluePanelRef.current, {
        opacity: 0,
        scale: 0.96,
        y: 30,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      })

      gsap.from('.contact-reveal', {
        opacity: 0,
        y: 25,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
      })

      // ── Scroll parallax ─────────────────────────────────
      gsap.to(backgroundRef.current, {
        yPercent: 22,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      })

      gsap.to(bluePanelRef.current, {
        yPercent: -42,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      gsap.to(japaneseRef.current, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.4,
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO: wire up to your preferred email service (EmailJS, Formspree, etc.)
    console.log('Contact form submitted')
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#f7f2e5] border-b-2 border-[#CAAB67]"
    >
      {/* Background leaves parallax layer */}
      <div
        ref={backgroundRef}
        className="pointer-events-none absolute inset-[-8%] h-[116%] w-[116%] max-w-none"
      >
        <img
          src={bgLeaves2}
          alt=""
          draggable="false"
          className="h-full w-full select-none object-cover opacity-80"
        />
      </div>

      {/* Blue panel (desktop) */}
      <div
        ref={bluePanelRef}
        className="hidden lg:flex absolute left-1/2 top-1/2 z-10 h-[60vh] w-[88vw] -translate-x-1/2 -translate-y-1/2 bg-[#5288c5] shadow-[0_30px_80px_rgba(50,70,90,0.12)] sm:h-[68vh] sm:w-[78vw] lg:h-[60vh] lg:w-[72vw]"
      >
        <div
          ref={japaneseRef}
          className="pointer-events-none absolute right-[5vw] top-1/2 z-20 -translate-y-1/2 select-none"
        >
          <div className="font-hamiba text-[7rem] leading-none text-white sm:text-[10rem] lg:text-[12rem]">
            <span className="block">交</span>
            <span className="block">信</span>
          </div>
        </div>
      </div>

      <div className="absolute left-1/2 top-1/2 z-30 w-[88vw] -translate-x-1/2 lg:-translate-x-3/4 -translate-y-1/2 overflow-hidden border border-white/50 bg-[#f7f2e5]/50 shadow-[0_30px_80px_rgba(30,40,50,0.18)] backdrop-blur-[10px] lg:max-w-140">
        <img
          src={bgLeaves}
          alt=""
          draggable="false"
          className="absolute h-full w-full select-none object-cover opacity-50 blur-xs"
        />

        <div className="relative flex flex-col px-7 py-9 sm:px-10 sm:py-12">
          <div className="contact-reveal">
            <p className="font-inter text-[24px] font-semibold tracking-wider text-[#5288c5]">
              START A PROJECT
            </p>
            <h2 className="mt-4 max-w-110 font-instrument text-[2.8rem] leading-[0.95] tracking-[-0.035em] text-[#242424] sm:text-[3.8rem]">
              Let's create something
              <br />
              beautiful together.
            </h2>
          </div>

          <div className="contact-reveal mt-8 h-px w-full bg-black/15" />

          <form onSubmit={handleSubmit} className="mt-10 flex flex-1 flex-col space-y-8">
            <div className="contact-reveal group relative border-b border-black/20">
              <input
                type="text"
                name="name"
                placeholder="your name"
                required
                className="h-16 w-full bg-transparent pr-16 font-instrument text-3xl leading-none tracking-[-0.03em] text-[#242424] outline-none placeholder:text-black/20 sm:text-4xl"
              />
              <span className="absolute -bottom-px left-0 h-0.5 w-0 bg-[#5288c5] transition-all duration-700 group-focus-within:w-full" />
            </div>

            <div className="contact-reveal group relative border-b border-black/20">
              <input
                type="email"
                name="email"
                placeholder="your email"
                required
                className="h-16 w-full bg-transparent pr-16 font-instrument text-3xl leading-none tracking-[-0.03em] text-[#242424] outline-none placeholder:text-black/20 sm:text-4xl"
              />
              <span className="absolute -bottom-px left-0 h-0.5 w-0 bg-[#5288c5] transition-all duration-700 group-focus-within:w-full" />
            </div>

            <div className="contact-reveal group relative flex border-b border-black/20">
              <textarea
                name="message"
                placeholder="Start writing..."
                required
                className="min-h-36 w-full bg-transparent pr-16 font-instrument text-3xl leading-none tracking-[-0.03em] text-[#242424] outline-none placeholder:text-black/20 sm:text-4xl"
              />
              <span className="absolute -bottom-px left-0 h-0.5 w-0 bg-[#5288c5] transition-all duration-700 group-focus-within:w-full" />
            </div>

            <div className="contact-reveal flex items-end justify-between">
              <button
                type="submit"
                className="group relative overflow-hidden font-instrument text-2xl sm:text-3xl bg-black text-white h-full w-full p-4 cursor-pointer hover:bg-[#5288c5] transition-colors duration-300"
              >
                <span>Send it</span>
                <span className="ml-3 inline-block transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact