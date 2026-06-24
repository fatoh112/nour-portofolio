import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import Tilt from 'react-parallax-tilt'

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = () => {
    let currentErrors = {}
    if (!formData.name.trim()) currentErrors.name = "Name token is required."
    if (!formData.email.trim()) {
      currentErrors.email = "Email routing path is required."
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      currentErrors.email = "Invalid email formatting sequence."
    }
    if (!formData.message.trim()) currentErrors.message = "Message load payload empty."
    return currentErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitted(true)
      setErrors({})
    } else {
      setErrors(validationErrors)
    }
  }

  const formVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.97, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="contact" className="py-24 px-6 relative max-w-3xl mx-auto overflow-visible">
      {/* Ambient background glow behind the final CTA block */}
      <div className="absolute inset-0 bg-[#ff6a00]/5 filter blur-[100px] pointer-events-none rounded-full w-96 h-96 m-auto"></div>

      <div className="text-center mb-12 select-none">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Initialize Contact</h2>
        <p className="text-gray-400 text-sm font-mono">[SYS_PORT] Dispatched message packets route directly to main repository inbox.</p>
      </div>

      <motion.div 
        variants={formVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="overflow-visible"
      >
        {/* Whole console container tilts in 3D on hover */}
        <Tilt
          tiltMaxAngleX={6}
          tiltMaxAngleY={6}
          perspective={1200}
          glareEnable={true}
          glareMaxOpacity={0.08}
          glareColor="#ff6a00"
          scale={1.01}
          className="overflow-visible rounded-2xl"
        >
          <div
            style={{
              boxShadow: '0 30px 60px -15px rgba(255, 106, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.03)',
              transformStyle: 'preserve-3d'
            }}
            className="glass-card p-8 md:p-10 rounded-2xl relative overflow-visible neon-border-orange"
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 flex flex-col items-center select-none"
                >
                  <CheckCircle className="w-16 h-16 text-[#ff9f45] mb-4 animate-bounce" />
                  <h3 className="text-2xl font-bold font-mono text-white mb-2">Transmission Secure</h3>
                  <p className="text-gray-400 text-sm font-mono text-center">
                    &gt; Payload dispatched successfully.<br />
                    &gt; Response pending validation.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" style={{ transformStyle: 'preserve-3d' }}>
                  {/* CLI Command Line Input 1: Name */}
                  <div className="flex flex-col text-left" style={{ transform: 'translateZ(30px)' }}>
                    <label htmlFor="name" className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                      nour.dev/input/name &gt;
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 font-mono text-gray-500 text-xs select-none">$ name_val:</span>
                      <input 
                        id="name"
                        name="name"
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black/45 border border-white/5 focus:border-[#ff6a00] focus:ring-4 focus:ring-[#ff6a00]/15 rounded-xl pl-24 pr-4 py-3.5 text-white text-xs font-mono focus:outline-none transition-all duration-300 caret-[#ff6a00]"
                        placeholder="John Doe"
                      />
                    </div>
                    {errors.name && <span className="text-xs text-red-400 block mt-1 font-mono">{errors.name}</span>}
                  </div>

                  {/* CLI Command Line Input 2: Email */}
                  <div className="flex flex-col text-left" style={{ transform: 'translateZ(30px)' }}>
                    <label htmlFor="email" className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                      nour.dev/input/email &gt;
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 font-mono text-gray-500 text-xs select-none">$ email_addr:</span>
                      <input 
                        id="email"
                        name="email"
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black/45 border border-white/5 focus:border-[#ff6a00] focus:ring-4 focus:ring-[#ff6a00]/15 rounded-xl pl-28 pr-4 py-3.5 text-white text-xs font-mono focus:outline-none transition-all duration-300 caret-[#ff6a00]"
                        placeholder="name@domain.com"
                      />
                    </div>
                    {errors.email && <span className="text-xs text-red-400 block mt-1 font-mono">{errors.email}</span>}
                  </div>

                  {/* CLI Command Line Input 3: Message */}
                  <div className="flex flex-col text-left" style={{ transform: 'translateZ(30px)' }}>
                    <label htmlFor="message" className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                      nour.dev/input/message &gt;
                    </label>
                    <div className="relative flex items-start pt-3 bg-black/45 border border-white/5 rounded-xl transition-all duration-300 focus-within:border-[#ff6a00] focus-within:ring-4 focus-within:ring-[#ff6a00]/15">
                      <span className="absolute left-4 font-mono text-gray-500 text-xs select-none">$ payload_data:</span>
                      <textarea 
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-transparent border-none pl-32 pr-4 text-white text-xs font-mono focus:outline-none transition-all duration-300 resize-none caret-[#ff6a00]"
                        placeholder="Outline details of project or proposal parameters..."
                      ></textarea>
                    </div>
                    {errors.message && <span className="text-xs text-red-400 block mt-1 font-mono">{errors.message}</span>}
                  </div>

                  {/* Major Terminal Execution Button */}
                  <div style={{ transform: 'translateZ(40px)' }}>
                    <motion.button 
                      type="submit" 
                      whileHover={{
                        y: -3,
                        scale: 1.015,
                        boxShadow: '0 0 30px rgba(255, 106, 0, 0.45)',
                        background: 'linear-gradient(to right, #ff6a00, #ffb066)'
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-[#ff6a00] to-[#ffb066] text-black font-mono font-bold text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all duration-200 btn-sheen"
                    >
                      <span className="opacity-60 text-[10px] font-mono mr-1">[SYS_EXEC]</span>
                      <Send className="w-4 h-4" /> DISPATCH_PAYLOAD
                    </motion.button>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </Tilt>
      </motion.div>
    </section>
  )
}

export default ContactForm