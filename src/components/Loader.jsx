import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black overflow-hidden"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Background radial glow */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-radial-at-center from-white/5 to-transparent pointer-events-none" 
      />

      <div className="relative flex flex-col items-center">
        {/* Gemini Star Logo - Pride themed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.1, rotate: -45, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)' }}
          transition={{ 
            duration: 1.5, 
            ease: [0.16, 1, 0.3, 1],
            delay: 0.2
          }}
          className="relative w-32 h-32 md:w-48 md:h-48 mb-8"
        >
          {/* Multi-layered glow for Pride effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0000] via-[#FF00FF] to-[#0000FF] blur-[60px] opacity-30 animate-pulse" />
          
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full filter drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          >
            <defs>
              <linearGradient id="prideGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FF0000' }} />
                <stop offset="16.6%" style={{ stopColor: '#FF8A00' }} />
                <stop offset="33.3%" style={{ stopColor: '#FFE600' }} />
                <stop offset="50%" style={{ stopColor: '#14FF00' }} />
                <stop offset="66.6%" style={{ stopColor: '#00A3FF' }} />
                <stop offset="83.3%" style={{ stopColor: '#0500FF' }} />
                <stop offset="100%" style={{ stopColor: '#AD00FF' }} />
              </linearGradient>
            </defs>
            {/* Gemini-style 4-pointed star */}
            <path
              d="M50 0C50 35 65 50 100 50C65 50 50 65 50 100C50 65 35 50 0 50C35 50 50 35 50 0Z"
              fill="url(#prideGradient)"
            />
          </svg>
        </motion.div>

        {/* Text Animation - Minimal White */}
        <div className="overflow-hidden">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
            className="text-white text-2xl md:text-3xl font-light tracking-[0.5em] uppercase"
          >
            Osman Boz
          </motion.h2>
        </div>

        {/* Loading subtle line - Minimal White */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.3 }}
          transition={{ duration: 1.5, delay: 1.5, ease: 'easeInOut' }}
          className="w-24 h-[1px] bg-white mt-6 origin-center"
        />
      </div>

      {/* Pride light streaks - subtle */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-px h-64 bg-gradient-to-b from-transparent via-[#FF0000] to-transparent rotate-45 blur-sm" />
        <div className="absolute top-1/3 right-1/4 w-px h-64 bg-gradient-to-b from-transparent via-[#0000FF] to-transparent -rotate-45 blur-sm" />
      </div>
    </motion.div>
  )
}
