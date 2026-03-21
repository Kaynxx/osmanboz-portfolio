import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaLinkedin } from 'react-icons/fa'
import { HiArrowDown } from 'react-icons/hi'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Apple-style ambient gradient orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] bg-[#007AFF]/8 rounded-full blur-[180px] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#5856D6]/8 rounded-full blur-[180px] animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="absolute top-[30%] right-[20%] w-[400px] h-[400px] bg-[#AF52DE]/5 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Liquid glass badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-block mb-8"
        >
          <div className="liquid-glass rounded-full px-5 py-2 inline-flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#34C759] animate-pulse" />
            <span className="text-[#f5f5f7]/60 text-xs font-medium tracking-widest uppercase">Kurucu & CEO</span>
          </div>
        </motion.div>

        {/* Main title — Apple-scale typography */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-[120px] font-black leading-[0.85] tracking-[-0.03em] mb-8"
        >
          <span className="text-[#f5f5f7]">Osman</span>
          <br />
          <span className="gradient-text">Boz.</span>
        </motion.h1>

        {/* Type animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-[#f5f5f7]/40 text-lg md:text-xl mb-6 h-[32px] font-light"
        >
          <TypeAnimation
            sequence={[
              'Global Teknoloji Ekosistemi',
              3000,
              'Dijital Dönüşüm Vizyoneri',
              3000,
              '35+ Ülkede Stratejik İş Birlikleri',
              3000,
            ]}
            repeat={Infinity}
            speed={40}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-[#f5f5f7]/25 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed font-light"
        >
          Teknolojiyi evrensel bir kaldıraç olarak kullanarak kalıcı,
          küresel değer yaratan dijital ekosistemler inşa ediyorum.
        </motion.p>

        {/* CTA — Liquid glass buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <a
            href="#about"
            className="group relative px-8 py-3.5 rounded-full bg-[#007AFF] text-white font-semibold text-sm hover:bg-[#0071E3] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,122,255,0.3)]"
          >
            Keşfet
          </a>
          <a
            href="#contact"
            className="liquid-glass rounded-full px-8 py-3.5 font-semibold text-sm text-[#f5f5f7]/70 hover:text-[#f5f5f7] transition-all duration-300 hover:scale-105"
          >
            İletişim
          </a>
        </motion.div>

        {/* Stats in liquid glass cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          className="grid grid-cols-3 gap-3 max-w-lg mx-auto"
        >
          {[
            { number: '35+', label: 'Ülke' },
            { number: '6', label: 'İştirak' },
            { number: '30+', label: 'Yıl Deneyim' },
          ].map((stat) => (
            <div key={stat.label} className="liquid-glass-card rounded-2xl p-4 text-center">
              <span className="text-2xl md:text-3xl font-black gradient-text block">{stat.number}</span>
              <span className="text-[#f5f5f7]/30 text-[10px] tracking-widest uppercase mt-1 block">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 liquid-glass rounded-full w-10 h-10 flex items-center justify-center text-[#f5f5f7]/30"
      >
        <HiArrowDown size={16} />
      </motion.a>
    </section>
  )
}
