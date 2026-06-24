import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Scroll3DWrapper from './Scroll3DWrapper'
import { 
  Code2, Braces, Layers, Database, HardDrive, 
  Cpu, GitPullRequest, Workflow, ShieldCheck, 
  Sparkles, Terminal
} from 'lucide-react'

const skillCategories = [
  {
    title: "Frontend Engineering",
    skills: [
      { name: "React / Vite", icon: <Code2 className="w-5 h-5 text-[#ff6a00]" /> },
      { name: "Next.js", icon: <Sparkles className="w-5 h-5 text-white" /> },
      { name: "Tailwind CSS", icon: <Layers className="w-5 h-5 text-[#ff6a00]" /> },
      { name: "Framer Motion", icon: <Workflow className="w-5 h-5 text-[#ff9f45]" /> },
      { name: "TypeScript", icon: <Braces className="w-5 h-5 text-[#ffb066]" /> }
    ]
  },
  {
    title: "Backend & Cloud",
    skills: [
      { name: "Node.js / Express", icon: <Terminal className="w-5 h-5 text-[#ffb066]" /> },
      { name: "Firebase Hosting/DB", icon: <Database className="w-5 h-5 text-[#ff9f45]" /> },
      { name: "PostgreSQL / SQL", icon: <HardDrive className="w-5 h-5 text-[#ff6a00]" /> },
      { name: "MongoDB", icon: <Database className="w-5 h-5 text-[#ffb066]" /> },
      { name: "REST APIs", icon: <Braces className="w-5 h-5 text-[#ff9f45]" /> }
    ]
  },
  {
    title: "AI & System Ops",
    skills: [
      { name: "OpenAI Integrations", icon: <Cpu className="w-5 h-5 text-[#ffb066]" /> },
      { name: "Workflow Automations", icon: <Workflow className="w-5 h-5 text-[#ff6a00]" /> },
      { name: "Webhooks / APIs", icon: <GitPullRequest className="w-5 h-5 text-[#ff9f45]" /> },
      { name: "CI/CD & Git Ops", icon: <ShieldCheck className="w-5 h-5 text-[#ffb066]" /> },
      { name: "Python Scripting", icon: <Code2 className="w-5 h-5 text-[#ff6a00]" /> }
    ]
  }
]

const SkillCard = ({ skill, variants }) => {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    
    // Direct style update for high-performance fluid neon tracking
    cardRef.current.style.setProperty('--mouse-x', `${mouseX}px`)
    cardRef.current.style.setProperty('--mouse-y', `${mouseY}px`)
  }

  return (
    <motion.div
      ref={cardRef}
      variants={variants}
      onMouseMove={handleMouseMove}
      whileHover={{
        y: -3
      }}
      className="relative overflow-visible rounded-xl border border-white/5 bg-[#0a0a0c] p-4 flex items-center gap-3 transition-all duration-300 group cursor-default liquid-glow-card"
    >
      <div className="z-10 p-2.5 bg-white/5 rounded-lg border border-white/5 group-hover:border-[#ff6a00]/25 transition-colors">
        {skill.icon}
      </div>
      <span className="z-10 text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">{skill.name}</span>
    </motion.div>
  )
}

const SkillsGrid = () => {
  // Stagger entry configurations
  const categoryVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.08,
        delayChildren: 0.15
      }
    }
  }

  const childCardVariants = {
    hidden: { opacity: 0, scale: 0.93, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.45, ease: 'easeOut' }
    }
  }

  return (
    <Scroll3DWrapper>
      <section id="skills" className="py-24 px-6 relative max-w-7xl mx-auto overflow-visible">
        {/* Decorative side light */}
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#ff6a00]/5 rounded-full filter blur-[100px] pointer-events-none"></div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Branded Technology Stack</h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#ff6a00] to-[#ffb066] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 overflow-visible">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={categoryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="glass-card p-6 rounded-2xl border border-white/5 relative overflow-visible"
            >
              <h3 className="text-lg font-bold text-white mb-6 border-b border-white/5 pb-3 tracking-wide">{category.title}</h3>
              <div className="flex flex-col gap-3 overflow-visible">
                {category.skills.map((skill, skillIdx) => (
                  <SkillCard key={skillIdx} skill={skill} variants={childCardVariants} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Scroll3DWrapper>
  )
}

export default SkillsGrid
