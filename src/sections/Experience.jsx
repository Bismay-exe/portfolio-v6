import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from '../components/SectionLabel'
import { EXPERIENCE } from '../data/portfolio'

import bgLeaves from '../assets/bg-leaves.webp'

const Experience = () => {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 0.8,
          },
        }
      )

      gsap.from('.exp-heading', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      })

      gsap.utils.toArray('.exp-card').forEach((card) => {
        gsap.from(card, {
          x: -50,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
          },
        })

        const tags = card.querySelectorAll('.exp-tag')
        if (tags.length) {
          gsap.from(tags, {
            y: 12,
            opacity: 0,
            stagger: 0.06,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 78%',
            },
          })
        }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#f7f2e5] border-b-2 border-[#CAAB67] px-6 py-28 sm:px-10 lg:px-[8vw]"
    >
      <img
        src={bgLeaves}
        alt=""
        draggable="false"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-[0.08]"
      />

      <div className="relative z-10 mx-auto max-w-275">

        <div className="exp-heading mb-4">
          <SectionLabel number="05" title="Experience" />
        </div>
        <h2 className="exp-heading mb-20 font-instrument text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.03em] text-[#242424]">
          What I've{' '}
          <span className="text-[#5288c5] italic">built &amp; learned</span>
        </h2>

        <div className="relative pl-8 sm:pl-14">

          <div
            ref={lineRef}
            className="absolute left-0 top-0 bottom-0 w-px bg-[#CAAB67]"
            style={{ transformOrigin: 'top center' }}
          />

          <div className="flex flex-col gap-16">
            {EXPERIENCE.map((item, index) => (
              <div key={item.id} className="exp-card relative">

                <div className="absolute left-[-1.85rem] sm:left-[-3.6rem] top-1.5 flex h-3.5 w-3.5 items-center justify-center">
                  <div className="h-3 w-3 rounded-full border-2 border-[#5288c5] bg-[#f7f2e5]" />
                </div>

                <div className="group border border-[#CAAB67]/50 bg-[#fdfbf2]/80 p-6 sm:p-8 transition-all duration-500 hover:border-[#5288c5]/40 hover:shadow-[0_8px_32px_rgba(82,136,197,0.08)]">

                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-space-mono text-[10px] tracking-[0.25em] uppercase text-[#5288c5]">
                        {item.type}
                      </span>
                      <h3 className="mt-1 font-instrument text-2xl tracking-tight text-[#242424] sm:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 font-inter text-base text-[#242424]/60">
                        {item.company}
                      </p>
                    </div>
                    <span className="font-space-mono text-[11px] tracking-[0.15em] text-[#242424]/40">
                      {item.period}
                    </span>
                  </div>

                  <p className="mb-5 font-inter text-sm leading-relaxed text-[#242424]/70 sm:text-base">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="exp-tag inline-flex items-center border border-[#CAAB67]/60 px-3 py-1 font-space-mono text-[10px] tracking-[0.15em] uppercase text-[#5288c5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="pointer-events-none absolute right-5 bottom-4 font-inter text-6xl font-bold leading-none tracking-[-0.06em] text-[#5288c5]/6 select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
