import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'

const links = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Hakkımda', href: '#about' },
  { name: 'Vizyon', href: '#skills' },
  { name: 'Projeler', href: '#projects' },
  { name: 'Deneyim', href: '#experience' },
  { name: 'İletişim', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { threshold: 0.3 }
    )
    links.forEach((link) => {
      const el = document.querySelector(link.href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className={`max-w-5xl mx-auto px-4 ${scrolled ? 'liquid-glass-light rounded-2xl mx-4 md:mx-auto py-3 px-6' : 'px-6 py-2'} transition-all duration-500`}>
        <div className="flex items-center justify-between">
          <a href="#hero" className="text-lg font-bold tracking-tight">
            <span className="gradient-text">OB</span>
            <span className="text-[#f5f5f7]/20">.</span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                  active === link.href
                    ? 'text-[#f5f5f7] bg-white/[0.08]'
                    : 'text-[#f5f5f7]/40 hover:text-[#f5f5f7]/70 hover:bg-white/[0.04]'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-[#f5f5f7]/50 hover:text-[#f5f5f7] text-xl"
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu — liquid glass */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden liquid-glass-strong mt-2 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col p-3 gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active === link.href
                      ? 'bg-white/[0.08] text-[#f5f5f7]'
                      : 'text-[#f5f5f7]/40 hover:text-[#f5f5f7] hover:bg-white/[0.04]'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
