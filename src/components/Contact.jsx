import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#007AFF]/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="liquid-glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#f5f5f7]/50 font-medium inline-block mb-6">İletişim</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.02em] leading-[0.9]">
            Birlikte
            <br />
            <span className="gradient-text">Çalışalım.</span>
          </h2>
          <p className="text-[#f5f5f7]/25 text-sm mt-6 max-w-md mx-auto font-light">
            Yeni projeler, iş birlikleri veya sadece merhaba demek için bana ulaşabilirsiniz.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-3"
          >
            {[
              { icon: FaEnvelope, label: 'E-posta', value: 'osman@boz.dev', color: '#007AFF' },
              { icon: FaMapMarkerAlt, label: 'Konum', value: 'İstanbul & Londra', color: '#5856D6' },
              { icon: FaLinkedin, label: 'LinkedIn', value: 'Osman Boz', color: '#34C759' },
            ].map((item) => (
              <div key={item.label} className="liquid-glass-card rounded-xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl liquid-glass flex items-center justify-center flex-shrink-0">
                    <item.icon style={{ color: item.color }} size={14} />
                  </div>
                  <div>
                    <span className="text-[#f5f5f7]/30 text-xs block">{item.label}</span>
                    <span className="text-[#f5f5f7]/70 text-sm">{item.value}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form — liquid glass */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="liquid-glass-light rounded-2xl p-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#f5f5f7]/30 mb-2 tracking-wide">Adınız</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#f5f5f7] text-sm placeholder-[#f5f5f7]/15 focus:outline-none focus:border-[#007AFF]/40 focus:bg-white/[0.06] transition-all duration-300"
                    placeholder="Osman Boz"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#f5f5f7]/30 mb-2 tracking-wide">E-posta</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#f5f5f7] text-sm placeholder-[#f5f5f7]/15 focus:outline-none focus:border-[#007AFF]/40 focus:bg-white/[0.06] transition-all duration-300"
                    placeholder="ornek@mail.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#f5f5f7]/30 mb-2 tracking-wide">Mesajınız</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#f5f5f7] text-sm placeholder-[#f5f5f7]/15 focus:outline-none focus:border-[#007AFF]/40 focus:bg-white/[0.06] transition-all duration-300 resize-none"
                  placeholder="Merhaba, sizinle çalışmak istiyorum..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#007AFF] text-white font-semibold text-sm hover:bg-[#0071E3] transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(0,122,255,0.25)]"
              >
                {sent ? 'Gönderildi ✓' : (
                  <>Mesaj Gönder <FaPaperPlane size={11} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
