// ─────────────────────────────────────────────────────────────
// src/App.jsx
//
// Root composition — assembles all sections in order.
// Each section is responsible for its own animations via GSAP.
// GSAP plugins are registered once in main.jsx.
// ─────────────────────────────────────────────────────────────

import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7f2e5]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}