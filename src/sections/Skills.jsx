import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import InfoRow from '../components/InfoRow'
import { SKILL_GROUPS } from '../data/portfolio'

import bgLeaves from '../assets/bg-leaves.webp'
import character from '../assets/char.png'

const Skills = () => {
  const sectionRef = useRef(null)

  const bgRef = useRef(null)
  const portraitRef = useRef(null)
  const fgRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {

      const handleMouseMove = (event) => {
        const rect = section.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5

        gsap.to(bgRef.current, {
          x: x * 18, y: y * 12, rotation: x * 0.6,
          duration: 1.5, ease: 'power3.out', overwrite: true,
        })
        gsap.to(portraitRef.current, {
          x: x * 25, y: y * 28,
          duration: 1.2, ease: 'power3.out', overwrite: true,
        })
        gsap.to(contentRef.current, {
          x: x * -30, y: y * -26,
          duration: 1, ease: 'power3.out', overwrite: true,
        })
        gsap.to(fgRef.current, {
          x: x * -80, y: y * -120,
          duration: 0.9, ease: 'power3.out', overwrite: true,
        })
      }

      section.addEventListener('mousemove', handleMouseMove)

      gsap.to(bgRef.current, {
        y: 100, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
      })
      gsap.to(portraitRef.current, {
        y: -70, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      gsap.to(contentRef.current, {
        y: -35, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      gsap.to(fgRef.current, {
        y: 130, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      })

      gsap.from('.skills-reveal', {
        y: 40, opacity: 0,
        stagger: 0.08, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 65%' },
      })

      return () => section.removeEventListener('mousemove', handleMouseMove)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-x-clip bg-[#f7f2e5] border-b-2 border-[#CAAB67] px-4 text-[#242424] sm:px-8 lg:px-12"
    >
      <img
        ref={bgRef}
        src={bgLeaves}
        alt=""
        draggable="false"
        className="pointer-events-none absolute inset-0 h-full select-none object-cover opacity-[0.25]"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto grid max-w-[1800px] grid-cols-1 gap-12 lg:grid-cols-[48%_52%] lg:gap-0"
      >
        <div className="md:sticky top-0 self-start">
          <div ref={portraitRef} className="relative flex min-h-150 md:h-screen items-center justify-center">
            <div className="skills-reveal absolute left-[12%] top-1/2 -translate-y-1/2 h-[72%] w-[78%] bg-[#5288c5] shadow-[0_25px_60px_rgba(40,60,80,0.12)]">

              <div ref={fgRef} className="absolute h-full w-full z-999 pointer-events-none">
                <span className="absolute -left-8 -top-25 font-inter text-[9rem] leading-none tracking-[-0.08em] text-white/30 sm:text-[11rem] lg:-left-6 lg:-top-14 lg:text-[13rem] [text-shadow:0_14px_40px_rgba(0,0,0,0.1)]">
                  02
                </span>
                <div className="absolute -right-14 md:-right-18.5 top-[2%] flex flex-col text-white font-hamiba text-[24vw] md:text-[18vh] leading-none tracking-[-14.5vw] md:tracking-[-12.5vh] [writing-mode:vertical-lr] [text-orientation:upright] [text-shadow:0_14px_40px_rgba(0,0,0,0.4)]">
                  BSM
                </div>
                <div className="absolute bottom-10 right-5 text-right text-white z-11">
                  <p className="font-inter text-2xl tracking-tight sm:text-3xl">INFRASTRUCTURE</p>
                  <p className="mt-1 font-space-mono text-[12px] tracking-[0.2em] opacity-70">
                    CROSS-DISCIPLINARY
                    <br />
                    ARCHITECTURE ACTIVE
                  </p>
                </div>
              </div>

              <div className="h-full w-full overflow-hidden">
                <img
                  src={character}
                  alt="Bismay"
                  draggable="false"
                  className="transform-[rotateY(180deg)] h-full w-full object-contain object-bottom select-none hover:scale-110 transition-all duration-500 ease-in-out"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-center px-4 pb-20 md:pt-40 lg:pl-22 lg:pr-8">
          <div className="skills-reveal mb-14 max-w-2xl">
            <h2 className="font-inter text-5xl leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              I build digital
              <br />
              systems where
              <span className="text-[#5288c5] font-instrument italic"> design</span>{' '}
              meets
              <br />
              engineering.
            </h2>
          </div>

          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="skills-reveal py-7">
              <h3 className="mb-5 font-space-mono font-semibold text-2xl tracking-wider">
                {group.title}
              </h3>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <InfoRow key={item.label} label={item.label} value={item.value} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills