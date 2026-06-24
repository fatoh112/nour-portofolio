import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Shield, Terminal } from 'lucide-react'

const strings = [
  "Building High-Performance Web Applications.",
  "Crafting Premium Glassmorphic User Interfaces.",
  "Engineering Intelligent AI & Systems Automation."
]

const logsData = [
  "Initializing OpenAI assistant core...",
  "Shopify webhook listener listening on port 8080...",
  "Loading state vectors in pinecone database...",
  "Firebase secure environment variables configured...",
  "Port bind successful. Vite server running on port 5173...",
  "Synaptic link established with client session...",
  "Compiling tailwind production styling modules...",
  "Latency check: 14ms (Optimal routing)...",
  "Checking SSL certificate validity...",
  "AI response index computed at 99.41% accuracy...",
  "Synchronizing repository updates with GitHub...",
  "Compiling bundle chunk sizes..."
]

const Hero = () => {
  const [text, setText] = useState('')
  const [loopNum, setLoopNum] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [delta, setDelta] = useState(100)
  
  // Real-time ticking indicators
  const [latency, setLatency] = useState(14)
  const [cpuUsage, setCpuUsage] = useState(12.4)
  const [aiConfidence, setAiConfidence] = useState(99.41)
  
  const [logs, setLogs] = useState(() => 
    logsData.slice(0, 5).map((txt, i) => ({ id: `init-${i}`, text: txt }))
  )
  const logIndexRef = useRef(5)
  const terminalRef = useRef(null)

  // Scroll Tracking for typography and drifting blurs
  const heroRef = useRef(null)
  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  // Translate scroll coordinates into typography animations
  const tracking = useTransform(scrollYProgress, [0, 0.8], ["0.02em", "0.22em"])
  const blurVal = useTransform(scrollYProgress, [0, 0.8], ["blur(0px)", "blur(18px)"])
  const opacityVal = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const driftY = useTransform(scrollYProgress, [0, 0.8], [0, -100])

  // Parallax glow variables
  const glowY1 = useTransform(scrollY, [0, 800], [0, 160])
  const glowY2 = useTransform(scrollY, [0, 800], [0, -80])

  // Subtitle typing effect loop
  useEffect(() => {
    let ticker = setInterval(() => {
      tick()
    }, delta)
    return () => clearInterval(ticker)
  }, [text, isDeleting])

  const tick = () => {
    let i = loopNum % strings.length
    let fullText = strings[i]
    let updatedText = isDeleting 
      ? fullText.substring(0, text.length - 1) 
      : fullText.substring(0, text.length + 1)

    setText(updatedText)

    if (isDeleting) {
      setDelta(45)
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true)
      setDelta(2200)
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false)
      setLoopNum(loopNum + 1)
      setDelta(80)
    }
  }

  // Ticking metrics simulation
  useEffect(() => {
    const latencyInterval = setInterval(() => {
      setLatency(prev => {
        const change = Math.floor(Math.random() * 3) - 1
        const next = prev + change
        return next >= 10 && next <= 18 ? next : 14
      })
    }, 450)

    const confidenceInterval = setInterval(() => {
      setAiConfidence(prev => {
        const change = (Math.random() * 0.04) - 0.02
        const next = prev + change
        return next >= 98.8 && next <= 99.9 ? parseFloat(next.toFixed(2)) : 99.41
      })
    }, 650)

    const cpuInterval = setInterval(() => {
      setCpuUsage(prev => {
        const change = (Math.random() * 1.6) - 0.8
        const next = prev + change
        return next >= 8.0 && next <= 25.0 ? parseFloat(next.toFixed(1)) : 12.4
      })
    }, 300)

    return () => {
      clearInterval(latencyInterval)
      clearInterval(confidenceInterval)
      clearInterval(cpuInterval)
    }
  }, [])

  // Auto-scrolling terminal log stream
  useEffect(() => {
    const logInterval = setInterval(() => {
      setLogs(prev => {
        const nextText = logsData[logIndexRef.current % logsData.length]
        logIndexRef.current += 1
        const newLog = { 
          id: `log-${Date.now()}-${logIndexRef.current}`, 
          text: nextText 
        }
        const nextLogs = [...prev, newLog]
        return nextLogs.slice(-15)
      })
    }, 1500)
    return () => clearInterval(logInterval)
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTo({
        top: terminalRef.current.scrollHeight,
        behavior: 'smooth'
      })
    }
  }, [logs])

  const headingText = "Creative Web Engineer & Full-Stack Developer"
  const words = headingText.split(" ")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  }

  const charVariants = {
    hidden: { y: 20, opacity: 0, filter: 'blur(8px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  }

  const consoleVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 25, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section 
      ref={heroRef}
      id="about" 
      className="min-h-screen flex items-center justify-center relative px-6 pt-24 md:pt-16 max-w-7xl mx-auto overflow-visible fluid-bg"
    >
      {/* Drifting background glow blurs with Scroll Parallax */}
      <motion.div 
        style={{ y: glowY1 }}
        className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-[#ff6a00]/5 rounded-full filter blur-[120px] pointer-events-none"
      />
      <motion.div 
        style={{ y: glowY2 }}
        className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-[#00F0FF]/5 rounded-full filter blur-[120px] pointer-events-none"
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 w-full"
      >
        {/* Left Side branding details */}
        <div className="lg:col-span-7 text-left flex flex-col items-start justify-center">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#ff6a00]/15 bg-[#101014]/60 backdrop-blur-md mb-6 text-[10px] font-mono tracking-wider text-gray-300"
          >
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff7a1a] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff7a1a]"></span>
            </span>
            SYSTEM SESSION // ACTIVE: NOUR.DEV
          </motion.div>

          {/* Staggered Word and Character Split Headline with Scroll-Linked tracking/blur */}
          <div className="overflow-visible mb-6">
            <motion.h1 
              style={{ 
                letterSpacing: tracking, 
                filter: blurVal, 
                opacity: opacityVal, 
                y: driftY 
              }}
              className="text-4xl md:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08] flex flex-wrap"
            >
              {words.map((word, wIdx) => {
                const isHighlighted = word === 'Web' || word === 'Developer' || word === 'Engineer' || word === '&';
                return (
                  <span key={wIdx} className="overflow-visible inline-flex pb-2 mr-3 md:mr-4 whitespace-nowrap">
                    {Array.from(word).map((char, cIdx) => (
                      <motion.span 
                        key={cIdx} 
                        variants={charVariants}
                        className={`inline-block font-sans ${isHighlighted ? 'text-gradient font-sans' : ''}`}
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                );
              })}
            </motion.h1>
          </div>

          <motion.div 
            variants={itemVariants}
            className="h-16 md:h-12 mb-8 flex items-center justify-start"
          >
            <p className="text-lg md:text-2xl font-mono text-gray-400">
              {text}
              <span className="animate-pulse text-[#ff6a00] ml-1">|</span>
            </p>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-stretch"
          >
            <motion.a 
              href="#projects" 
              whileHover={{ y: -2, scale: 1.02, boxShadow: '0 0 20px rgba(255, 106, 0, 0.3)', borderColor: '#ff6a00' }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-transparent border border-[#ff6a00]/30 text-[#ff6a00] hover:text-black hover:bg-[#ff6a00] font-mono font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#ff6a00]/5 transition-all duration-200 console-btn btn-sheen"
            >
              <span className="opacity-60 text-[10px] font-mono mr-1">[SYS_EXEC]</span>
              EXPLORE PROJECTS
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
            <motion.a 
              href="#contact" 
              whileHover={{ y: -2, scale: 1.02, boxShadow: '0 0 20px rgba(0, 240, 255, 0.2)', borderColor: '#00F0FF' }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 border border-[#00F0FF]/30 bg-transparent text-[#00F0FF] hover:text-black hover:bg-[#00F0FF] font-mono font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-200 console-btn"
            >
              <span className="opacity-60 text-[10px] font-mono mr-1">[SYS_CONN]</span>
              LET'S COLLABORATE
            </motion.a>
          </motion.div>
        </div>

        {/* Right futuristic console console panel */}
        <motion.div 
          variants={consoleVariants}
          className="lg:col-span-5 flex justify-center items-center relative overflow-visible py-10"
        >
          {/* Futuristic Panel Grid with Orange Glow Border */}
          <div className="w-full max-w-sm glass-card border border-[#ff6a00]/15 rounded-2xl overflow-hidden p-6 relative flex flex-col gap-6 shadow-glow-orange-soft">
            {/* Console Header Bar */}
            <div className="flex justify-between items-center border-b border-white/5 pb-3 select-none">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-500/80"></span>
                <span className="h-2 w-2 rounded-full bg-yellow-500/80"></span>
                <span className="h-2 w-2 rounded-full bg-[#10B981]/80"></span>
              </div>
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">SYS_MONITOR // CORE: V1</span>
            </div>

            {/* Glowing 3D concentric Orbit paths */}
            <div className="h-44 w-full flex items-center justify-center relative select-none">
              {/* Outer orbit with infinite spin and orbital dot */}
              <div className="absolute w-36 h-36 border border-dashed border-[#ff6a00]/20 rounded-full animate-[spin_15s_linear_infinite]">
                <div className="absolute -top-1 left-1/2 w-2.5 h-2.5 bg-[#ff6a00] rounded-full shadow-[0_0_8px_#ff6a00]" />
              </div>
              {/* Inner orbit with reverse infinite spin and orbital dot */}
              <div className="absolute w-24 h-24 border border-[#00F0FF]/15 rounded-full animate-[spin_8s_linear_infinite_reverse]">
                <div className="absolute -top-1 left-1/2 w-2 h-2 bg-[#00F0FF] rounded-full shadow-[0_0_8px_#00F0FF]" />
              </div>
              {/* Glowing Core */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff6a00] to-[#ffb066] flex items-center justify-center shadow-[0_0_15px_rgba(255,106,0,0.4)] relative z-10 animate-pulse">
                <Shield className="w-5 h-5 text-black" />
              </div>
            </div>

            {/* Glowing Digital Tickers */}
            <div className="grid grid-cols-3 gap-2 border-t border-b border-white/5 py-4 select-none">
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-mono text-gray-500 tracking-wider uppercase">LATENCY</span>
                <span className="text-base font-mono text-[#00F0FF] font-bold mt-1">
                  {latency}ms
                </span>
              </div>
              <div className="flex flex-col text-left border-l border-r border-white/5 px-2">
                <span className="text-[9px] font-mono text-gray-500 tracking-wider uppercase">CPU_LOAD</span>
                <span className="text-base font-mono text-white font-bold mt-1">
                  {cpuUsage}%
                </span>
              </div>
              <div className="flex flex-col text-left pl-2">
                <span className="text-[9px] font-mono text-gray-500 tracking-wider uppercase">AI_CONF</span>
                <span className="text-base font-mono text-[#ff6a00] font-bold mt-1">
                  {aiConfidence}%
                </span>
              </div>
            </div>

            {/* Continuous auto-scrolling terminal logs */}
            <div 
              ref={terminalRef}
              className="flex flex-col text-left font-mono text-[10px] text-gray-500 h-28 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent gap-2 bg-black/40 p-3 rounded-lg border border-white/5"
            >
              <div className="text-[9px] font-bold text-gray-400 border-b border-white/5 pb-1 mb-1 sticky top-0 bg-[#09090c]/90 flex justify-between z-10 select-none">
                <span>TERMINAL_OUTPUT</span>
                <span className="text-[#00F0FF] animate-pulse">● ACTIVE_STREAM</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <AnimatePresence initial={false}>
                  {logs.map((log) => (
                    <motion.div 
                      key={log.id} 
                      initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="truncate text-gray-400 flex items-center gap-1.5"
                    >
                      <span className="text-[#ff6a00] font-bold select-none">&gt;</span>
                      <span className="font-mono text-gray-300">{log.text}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
