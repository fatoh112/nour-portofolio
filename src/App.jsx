import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Pillars from './components/Pillars'
import Projects from './components/Projects'
import SkillsGrid from './components/SkillsGrid'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import CreativeBackground from './components/CreativeBackground'

function App() {
  // Initialize and mount Lenis smooth scrolling inside a leak-proof global requestAnimationFrame loop
  useEffect(() => {
    let lenis;
    let rafId;

    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential scroll decay
        direction: 'vertical',
        gestureDirection: 'vertical',
        smoothWheel: true,
        syncTouch: false,
      })

      const raf = (time) => {
        if (lenis) {
          lenis.raf(time)
          rafId = requestAnimationFrame(raf)
        }
      }

      rafId = requestAnimationFrame(raf)
      console.log("Lenis scroll physics initialized and running inside RAF loop.")
    } catch (err) {
      console.error("Lenis failed to initialize, falling back to browser scrolling thread:", err)
    }

    // Cleanup Lenis and cancel requestAnimationFrame to prevent memory leaks or duplicate loops
    return () => {
      if (lenis) {
        try {
          lenis.destroy()
        } catch (e) {
          console.error("Error during Lenis destruction:", e)
        }
      }
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <div className="w-full min-h-screen fluid-mesh-bg text-gray-100 relative">
      {/* 3D Canvas Background rendering flowing WebGL particle sparklines */}
      <CreativeBackground />
      
      {/* Global Navigation Header */}
      <Navbar />
      
      {/* Main content body without scroll container overflows */}
      <main className="relative z-10">
        <Hero />
        <Pillars />
        <Projects />
        <SkillsGrid />
        <ContactForm />
      </main>
      
      {/* Footer details */}
      <Footer />
    </div>
  )
}

export default App
