import { useEffect, useRef } from 'react'
import gsap from 'gsap'

import { PROJECTS } from '../data/portfolio'

import bgLeaves from '../assets/bg-leaves.webp'
import fgLeaves from '../assets/fg-plants.webp'
import project1Img from '../assets/project-1.png'
import project2Img from '../assets/project-2.png'
import project3Img from '../assets/project-3.png'
import project4Img from '../assets/project-4.png'

const LOCAL_IMAGES = {
  'css-shape-generator': project1Img,
  'portfolio-v4': project2Img,
  'productivity-dashboard': project3Img,
  'skymart': project4Img,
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

      <div ref={containerRef} className=" w-full px-6 py-24 sm:px-10 lg:px-[5vw]">
        <div className="sticky top-0 md:h-screen w-full flex justify-center items-center py-16">
          <h2 className="font-instrument text-[clamp(8rem,12vw,18rem)] leading-[0.85] tracking-tighter">
            Projects
          </h2>
        </div>

        <div className="flex flex-col gap-24 lg:gap-32 w-full md:px-12 py-12">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              localImage={LOCAL_IMAGES[project.id]}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

const ProjectCard = ({ project, localImage, index }) => {
  const resolvedImage = localImage ?? project.image
  const isRightAligned = index % 2 !== 0

  return (
    <article className={`group w-full md:w-[60%] ${isRightAligned ? 'md:self-end md:ml-auto' : 'md:self-start md:mr-auto'}`}>
      <a href={project.link} target="_blank" rel="noreferrer" className="block">
        <div
          className="relative overflow-hidden rounded-xl border border-[#CAAB67] shadow-2xl"
          style={{ backgroundColor: project.bg }}
        >
          {resolvedImage ? (
            <img
              src={resolvedImage}
              alt={project.title}
              className="h-full w-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out"
            />
          ) : (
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
