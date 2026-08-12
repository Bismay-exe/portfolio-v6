// ─────────────────────────────────────────────────────────────
// src/hooks/useParallax.js
//
// Custom hook that encapsulates the repeated mousemove parallax
// + ScrollTrigger parallax pattern used in Hero, Skills, Contact.
//
// Usage:
//   const { sectionRef, bindLayer } = useParallax()
//   bindLayer(ref, { mouseX: 18, mouseY: 32, scrollY: 400 })
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * @typedef {Object} LayerOptions
 * @property {number} [mouseX=0]    - parallax distance on X from mouse (px, positive = follows mouse)
 * @property {number} [mouseY=0]    - parallax distance on Y from mouse (px)
 * @property {number} [mouseRot=0]  - rotation from mouse (degrees)
 * @property {number} [scrollY=0]   - Y offset at scroll end (px, positive = moves down)
 * @property {number} [scrub=1]     - GSAP scrub value for ScrollTrigger
 */

/**
 * useParallax
 *
 * Returns a sectionRef to attach to your section element,
 * and a `bindLayer(ref, options)` function to register each parallax layer.
 * Call bindLayer inside a useEffect after refs are available.
 */
export function useParallax() {
  const sectionRef = useRef(null)

  /**
   * @param {React.MutableRefObject} layerRef
   * @param {LayerOptions} options
   * @param {gsap.Context} ctx - gsap context to scope animations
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

    // Scroll-based parallax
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

    // Mouse parallax — returns cleanup function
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
