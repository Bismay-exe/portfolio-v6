import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * @typedef {Object} LayerOptions
 * @property {number} [mouseX=0]
 * @property {number} [mouseY=0]
 * @property {number} [mouseRot=0]
 * @property {number} [scrollY=0]
 * @property {number} [scrub=1]
 */

export function useParallax() {
  const sectionRef = useRef(null)

  /**
   * @param {React.MutableRefObject} layerRef
   * @param {LayerOptions} options
   * @param {gsap.Context} ctx
   */
  function bindLayer(layerRef, options = {}, ctx) {
    const {
      mouseX = 0,
      mouseY = 0,
      mouseRot = 0,
      scrollY = 0,
      scrub = 1,
    } = options

    const section = sectionRef.current
    const el = layerRef.current
    if (!section || !el) return

    if (scrollY !== 0) {
      gsap.to(el, {
        y: scrollY,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub,
        },
      })
    }

    const handleMouseMove = (event) => {
      const rect = section.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5

      gsap.to(el, {
        x: x * mouseX,
        y: y * mouseY,
        rotation: x * mouseRot,
        duration: 1.2,
        ease: 'power3.out',
        overwrite: true,
      })
    }

    if (mouseX !== 0 || mouseY !== 0) {
      section.addEventListener('mousemove', handleMouseMove)
      return () => section.removeEventListener('mousemove', handleMouseMove)
    }
  }

  return { sectionRef, bindLayer }
}
