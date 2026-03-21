import { motion } from 'framer-motion'
import { FaLinkedin, FaArrowUp } from 'react-icons/fa'

const navLinks = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Hakkımda', href: '#about' },
  { name: 'Vizyon', href: '#skills' },
  { name: 'Projeler', href: '#projects' },
  { name: 'Deneyim', href: '#experience' },
  { name: 'İletişim', href: '#contact' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Top — liquid glass bar */}
        <div className="liquid-glass-light rounded-2xl p-8 md:p-10 mb-10">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div>
              <a href="#hero" className="text-2xl font-black inline-block mb-3">
                <span className="gradient-text">OB</span>
                <span className="text-[#f5f5f7]/15">.</span>
              </a>
              <p className="text-[#f5f5f7]/25 text-sm leading-relaxed max-w-xs">
                Teknolojiyi evrensel bir kaldıraç olarak kullanarak
                kalıcı, küresel değer yaratan dijital ekosistemler.
              </p>
            </div>

            <div>
              <span className="text-[#f5f5f7]/30 text-xs font-medium tracking-wide block mb-4">Navigasyon</span>
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[#f5f5f7]/25 hover:text-[#007AFF] text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end gap-4">
              <div>
                <span className="text-[#f5f5f7]/30 text-xs font-medium tracking-wide block mb-4 md:text-right">Bağlantılar</span>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="liquid-glass rounded-xl w-10 h-10 flex items-center justify-center text-[#f5f5f7]/25 hover:text-[#007AFF] transition-colors inline-flex"
                >
                  <FaLinkedin size={14} />
                </a>
              </div>

              <motion.button
                onClick={scrollToTop}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="liquid-glass rounded-xl w-10 h-10 flex items-center justify-center text-[#f5f5f7]/25 hover:text-[#007AFF] transition-colors"
                aria-label="Yukarı çık"
              >
                <FaArrowUp size={12} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
          <p className="text-[#f5f5f7]/15 text-xs">&copy; 2026 Osman Boz. Tüm hakları saklıdır.</p>
          <p className="text-[#f5f5f7]/15 text-xs">Istanbul & London</p>
        </div>
      </div>
    </footer>
  )
}
