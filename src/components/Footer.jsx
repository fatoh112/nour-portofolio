import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-[#17171c] py-8 text-center text-xs text-gray-500 bg-[#050505] relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Nour. All rights reserved.</p>
        <p className="tracking-wide">Engineered via Antigravity & Hosted on Firebase</p>
      </div>
    </footer>
  )
}

export default Footer
