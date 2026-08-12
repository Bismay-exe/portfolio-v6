// ─────────────────────────────────────────────────────────────
// src/sections/About.jsx
//
// Brief bio section between Hero and Skills.
// Uses GSAP ScrollTrigger for staggered reveal animations.
// Matches the warm cream + blue portfolio aesthetic.
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from '../components/SectionLabel'
import { INFO } from '../data/portfolio'

import bgLeaves from '../assets/bg-leaves.webp'

const About = () => {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {

      // Staggered text reveal
      gsap.from('.about-bio-reveal', {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      })

      // Horizontal line expand
      gsap.from(lineRef.current, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
        },
      })

      // Floating stat numbers count-up feel
      gsap.from('.about-stat', {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-stats',
          start: 'top 80%',
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#f7f2e5] border-b-2 border-[#CAAB67] px-6 py-28 sm:px-10 lg:px-[8vw]"
    >
      {/* Background texture */}
      <img
        src={bgLeaves}
        alt=""
        draggable="false"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-[0.08]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">

        {/* Section label */}
        <div className="about-bio-reveal mb-16">
          <SectionLabel number="01" title="About" />
        </div>

        {/* Main headline */}
        <div className="mb-12 max-w-4xl">
          <h2 className="about-bio-reveal font-instrument text-[clamp(2.8rem,6vw,6rem)] leading-[0.95] tracking-[-0.03em] text-[#242424]">
            I build digital systems
            <br />
            where{' '}
            <span className="text-[#5288c5] italic">design</span>{' '}
            meets engineering.
          </h2>
        </div>

        {/* Divider */}
        <div
          ref={lineRef}
          className="mb-16 h-px w-full bg-[#CAAB67]/50"
          style={{ transformOrigin: 'left center' }}
        />

        {/* Two-column bio */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[55%_45%] lg:gap-20">

          <div>
            <p className="about-bio-reveal font-instrument text-xl leading-relaxed text-[#242424]/80 sm:text-2xl">
              {INFO.bio.split('\n').map((line, i) => (
                <span key={i} className="block mb-4 last:mb-0">{line}</span>
              ))}
            </p>

            <div className="about-bio-reveal mt-10 flex flex-wrap gap-4">
              <a
                href={INFO.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 border border-[#CAAB67] px-5 py-2.5 font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#242424] transition-all duration-300 hover:bg-[#5288c5] hover:border-[#5288c5] hover:text-white"
              >
                GitHub
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
              <a
                href={INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 border border-[#CAAB67] px-5 py-2.5 font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#242424] transition-all duration-300 hover:bg-[#5288c5] hover:border-[#5288c5] hover:text-white"
              >
                LinkedIn
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="about-stats grid grid-cols-2 gap-6 content-start">
            {[
              { value: '2+', label: 'Years Building' },
              { value: '10+', label: 'Projects Shipped' },
              { value: '3+', label: 'Tech Stacks' },
              { value: '∞', label: 'Curiosity' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="about-stat border border-[#CAAB67]/50 p-6 hover:border-[#5288c5]/50 transition-colors duration-300 group"
              >
                <span className="block font-instrument text-[3.5rem] leading-none tracking-tighter text-[#5288c5] group-hover:text-[#242424] transition-colors duration-300">
                  {value}
                </span>
                <span className="mt-2 block font-space-mono text-[10px] tracking-[0.2em] uppercase text-[#242424]/50">
                  {label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
