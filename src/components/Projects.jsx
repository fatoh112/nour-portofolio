import React from 'react'
import { Github, ExternalLink, MessageSquare, ShoppingBag, Terminal } from 'lucide-react'
import { motion } from 'framer-motion'
import Tilt from 'react-parallax-tilt'

const projects = [
  {
    icon: <MessageSquare className="w-6 h-6 text-[#ff6a00]" />,
    title: "AI E-Commerce Automation Bot",
    desc: "A production-grade asynchronous Node.js WhatsApp engine utilizing OpenAI assistant threads and Shopify APIs to automate customer inquiries, order checkout flows, and status tracking.",
    tags: ["Node.js", "OpenAI API", "Shopify API", "Webhooks"],
    codeLink: "#",
    liveLink: "#"
  },
  {
    icon: <ShoppingBag className="w-6 h-6 text-[#ffb066]" />,
    title: "NexaStore Digital Storefront",
    desc: "A high-performance modern e-commerce platform built with React, styled using Tailwind CSS, and integrated with Stripe. Features sub-second page loads, custom cart management, and serverless edge functions.",
    tags: ["React Engine", "Tailwind UI", "Stripe API", "Edge Middleware"],
    codeLink: "#",
    liveLink: "#"
  },
  {
    icon: <Terminal className="w-6 h-6 text-[#ff9f45]" />,
    title: "DevFlow Automation Dashboard",
    desc: "A custom developer workflow hub coordinating webhook signals from GitHub, Discord, and Trello. Aggregates build health notifications, automated code reviews, and project metrics in a sleek portal.",
    tags: ["React", "Express APIs", "Discord Webhooks", "Git Integration"],
    codeLink: "#",
    liveLink: "#"
  }
]

const Projects = () => {
  // Stagger animation container variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40, 
      filter: "blur(10px)" 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <section id="projects" className="py-24 px-6 relative max-w-7xl mx-auto overflow-visible">
      {/* Ambient background glow behind the projects grid */}
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-[#00F0FF]/3 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="text-center mb-16 select-none">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Production Builds</h2>
        <div className="h-1 w-12 bg-gradient-to-r from-[#ff6a00] to-[#ffb066] mx-auto rounded-full"></div>
      </div>

      {/* Grid container with motion reveal stagger */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-visible"
      >
        {projects.map((proj, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div 
              key={index} 
              variants={cardVariants}
              className="overflow-visible h-full"
            >
              <Tilt
                perspective={1200}
                glareEnable={true}
                glareMaxOpacity={0.15}
                glareColor={isEven ? "#ff6a00" : "#00f0ff"}
                glareBorderRadius="16px"
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                className="h-full"
              >
                <div className={`group rounded-2xl border border-white/5 bg-black/40 backdrop-blur-xl flex flex-col h-full transition-all duration-300 ${
                  isEven ? 'neon-border-glow-orange' : 'neon-border-glow-cyan'
                }`}>
                  <div className="p-8 flex-grow" style={{ transformStyle: 'preserve-3d' }}>
                    {/* Icon scale-up micro-animation on hover */}
                    <div 
                      style={{ transform: 'translateZ(50px)' }}
                      className={`mb-6 p-3 bg-white/5 w-fit rounded-xl border border-white/5 group-hover:scale-110 transition-all duration-300 ${
                        isEven ? 'group-hover:border-[#ff6a00]/40' : 'group-hover:border-[#00F0FF]/40'
                      }`}
                    >
                      {proj.icon}
                    </div>
                    <h3 
                      style={{ transform: 'translateZ(40px)' }}
                      className={`text-xl font-bold text-white mb-3 tracking-tight transition-colors duration-300 ${
                        isEven ? 'group-hover:text-[#ffb066]' : 'group-hover:text-[#00F0FF]'
                      }`}
                    >
                      {proj.title}
                    </h3>
                    <p 
                      style={{ transform: 'translateZ(30px)' }}
                      className="text-gray-400 text-sm leading-relaxed mb-6"
                    >
                      {proj.desc}
                    </p>
                    
                    {/* Console Tags with Active Dots */}
                    <div 
                      style={{ transform: 'translateZ(25px)' }}
                      className="flex flex-wrap gap-2 select-none"
                    >
                      {proj.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] font-mono bg-black/40 border border-white/5 text-gray-400 px-2.5 py-0.5 rounded flex items-center">
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 transition-colors ${
                            isEven ? 'bg-[#ff6a00]/40 group-hover:bg-[#ff6a00]' : 'bg-[#00F0FF]/40 group-hover:bg-[#00F0FF]'
                          }`} />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Futuristic Console Link Badges with Sheen sweeps */}
                  <div 
                    style={{ transform: 'translateZ(20px)' }}
                    className="p-6 bg-white/[0.01] border-t border-white/5 flex gap-4"
                  >
                    <a 
                      href={proj.codeLink} 
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-mono border border-white/5 hover:border-[#00F0FF]/40 bg-white/5 hover:bg-[#00F0FF]/10 rounded-lg text-gray-300 transition-all btn-sheen"
                    >
                      <span className="opacity-55">[SYS_SRC]</span>
                      <Github className="w-3.5 h-3.5" /> Source
                    </a>
                    <a 
                      href={proj.liveLink} 
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-mono border rounded-lg text-white transition-all btn-sheen ${
                        isEven 
                          ? 'bg-[#ff6a00]/10 border-[#ff6a00]/30 hover:bg-[#ff6a00] hover:text-black hover:border-[#ff6a00]' 
                          : 'bg-[#00F0FF]/10 border-[#00F0FF]/30 hover:bg-[#00F0FF] hover:text-black hover:border-[#00F0FF]'
                      }`}
                    >
                      <span className="opacity-55">[SYS_LIVE]</span>
                      <ExternalLink className="w-3.5 h-3.5" /> Live Build
                    </a>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}

export default Projects