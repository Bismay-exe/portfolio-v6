import { useEffect, useRef } from 'react'
import gsap from 'gsap'

import { PROJECTS } from '../data/portfolio'

import bgLeaves from '../assets/bg-leaves.webp'
import fgLeaves from '../assets/fg-plants.webp'
import project1Img from '../assets/project-1.png'

const LOCAL_IMAGES = {
  'css-shape-generator': project1Img,
}

const Projects = () => {
  const sectionRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const container = containerRef.current
    if (!section || !container) return

    const ctx = gsap.context(() => {
      const getScrollAmount = () =>
        Math.max(0, container.scrollHeight - window.innerHeight)

      gsap.to(container, {
        y: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative h-screen w-full bg-[#f7f2e5] text-[#242424] overflow-hidden border-b-2 border-[#CAAB67]"
    >
      <img
        src={bgLeaves}
        alt=""
        draggable="false"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-[0.15]"
      />
      <img
        src={fgLeaves}
        alt=""
        draggable="false"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover drop-shadow-xl drop-shadow-black/40 z-10"
      />

      <div ref={containerRef} className="w-full px-6 py-24 sm:px-10 lg:px-[5vw]">
        <div className="w-full flex justify-center items-center py-16">
          <h2 className="font-instrument text-[clamp(3rem,7vw,7rem)] leading-[0.85] tracking-tighter">
            Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-24 md:grid-cols-2 lg:gap-x-12 lg:gap-y-32 md:p-18">
          <article className="hidden md:block" />

          {PROJECTS.map((project, index) => {
            const needsLeadingSpacer = index > 0 && index % 2 === 0
            return (
              <>
                {needsLeadingSpacer && (
                  <article key={`spacer-${index}`} className="hidden md:block" />
                )}
                <ProjectCard
                  key={project.id}
                  project={project}
                  localImage={LOCAL_IMAGES[project.id]}
                />
              </>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Project Card ─────────────────────────────────────────────
const ProjectCard = ({ project, localImage }) => {
  const resolvedImage = localImage ?? project.image

  return (
    <article className="group">
      <a href={project.link} className="block">
        <div
          className="relative aspect-4/3 overflow-hidden rounded-xl border border-[#CAAB67] shadow-2xl"
          style={{ backgroundColor: project.bg }}
        >
          {resolvedImage ? (
            <img
              src={resolvedImage}
              alt={project.title}
              className="h-full w-full object-cover group-hover:scale-110 transition-all duration-700 ease-in-out"
            />
          ) : (
            // Placeholder when no image is set
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-instrument text-2xl italic text-white/40">
                {project.title}
              </span>
            </div>
          )}

          <span className="absolute left-5 top-5 font-space-mono text-[9px] tracking-[0.25em] text-black/40">
            {project.number}
          </span>
          <span className="absolute bottom-5 right-5 font-instrument text-sm italic text-black/40">
            ↗
          </span>
        </div>
      </a>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-instrument text-2xl tracking-tight">{project.title}</h3>
          <p className="mt-2 max-w-md font-instrument text-base leading-relaxed text-black/45">
            {project.description}
          </p>
        </div>
        <span className="shrink-0 font-instrument text-sm italic text-black/30">
          {project.year}
        </span>
      </div>
    </article>
  )
}

export default Projects
