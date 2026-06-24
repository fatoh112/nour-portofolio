import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4 shadow-lg shadow-black/40' : 'bg-transparent py-6'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#about" className="flex items-center gap-2 font-bold text-xl tracking-tight text-white group">
          <Code className="w-6 h-6 text-[#ff6a00] group-hover:rotate-180 transition-transform duration-500" />
          <span>NOUR<span className="text-[#ff7a1a]">.</span>DEV</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-gray-400 hover:text-[#ff6a00] transition-colors duration-200 relative group/link"
            >
              {link.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-[#ff6a00] transition-all duration-300 group-hover/link:w-full" />
            </a>
          ))}
          <motion.a 
            href="#contact" 
            whileHover={{ y: -2, scale: 1.02, boxShadow: '0 0 20px rgba(255, 106, 0, 0.35)' }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2.5 text-sm font-bold rounded-lg bg-gradient-to-r from-[#ff6a00] to-[#ffb066] text-black shadow-lg shadow-[#ff6a00]/10 transition-all duration-200 btn-sheen"
          >
            Get In Touch
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer (with smooth fade-slide transition) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden absolute top-full left-0 w-full bg-[#050505]/95 border-b border-[#17171c] backdrop-blur-lg flex flex-col py-6 px-6 gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)} 
                className="text-lg font-medium text-gray-300 hover:text-[#ff6a00] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <motion.a 
              href="#contact" 
              onClick={() => setIsOpen(false)} 
              whileTap={{ scale: 0.98 }}
              className="w-full text-center px-4 py-3 text-sm font-semibold rounded-lg bg-gradient-to-r from-[#ff6a00] to-[#ffb066] text-black shadow-[#ff6a00]/20 shadow-md"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
