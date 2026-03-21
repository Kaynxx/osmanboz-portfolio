import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    period: '2012 — Günümüz',
    role: 'Kurucu & CEO',
    company: 'Global Yazılım Şirketi',
    desc: 'Global ölçekte yazılım şirketinin kuruluşu ve yönetimi. Ürün geliştirme, ekip oluşturma, iş stratejisi ve uluslararası müşteri portföyü yönetimi.',
    tags: ['Yönetim', 'Teknoloji', 'Strateji'],
    active: true,
    color: '#007AFF',
  },
  {
    period: '2007 — 2012',
    role: 'Uluslararası İş Geliştirme & Eğitim',
    company: 'Londra Dönemi',
    desc: 'Londra\'da uluslararası iş geliştirme ve eğitim alanında deneyim. Farklı kültürlerle çalışma, global iş ağları oluşturma ve profesyonel gelişim.',
    tags: ['İş Geliştirme', 'Eğitim', 'Liderlik'],
    active: false,
    color: '#5856D6',
  },
  {
    period: '1990\'lar — 2007',
    role: 'Yönetim ve Operasyon',
    company: 'Turizm Sektörü',
    desc: 'Turizm sektöründe uzun yıllar yönetim ve operasyon deneyimi. Müşteri ilişkileri, ekip yönetimi ve operasyonel süreçlerin optimizasyonu.',
    tags: ['Yönetim', 'Operasyon', 'Turizm'],
    active: false,
    color: '#34C759',
  },
]

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="absolute top-1/3 left-0 w-[600px] h-[400px] bg-[#34C759]/4 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="liquid-glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#f5f5f7]/50 font-medium inline-block mb-6">Deneyim</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.02em] leading-[0.9]">
            Kariyer
            <br />
            <span className="gradient-text">Yolculuğu.</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.period}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="liquid-glass-card rounded-2xl p-6 md:p-8 group relative overflow-hidden"
            >
              {/* Colored accent line */}
              {exp.active && (
                <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, ${exp.color}, transparent)` }} />
              )}

              <div className="grid md:grid-cols-12 gap-5">
                <div className="md:col-span-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: exp.color, opacity: exp.active ? 1 : 0.3 }} />
                    <span className="text-xs font-mono tracking-wide" style={{ color: exp.color, opacity: 0.7 }}>{exp.period}</span>
                  </div>
                  {exp.active && (
                    <span className="text-[10px] font-medium text-[#34C759]/60 ml-4">Aktif</span>
                  )}
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-base font-bold text-[#f5f5f7] mb-1 group-hover:text-[#007AFF] transition-colors">{exp.role}</h3>
                  <p className="text-[#f5f5f7]/30 text-sm font-medium mb-3">{exp.company}</p>
                  <p className="text-[#f5f5f7]/30 text-sm leading-[1.8] mb-4">{exp.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-[#f5f5f7]/[0.04] text-[#f5f5f7]/25 border border-[#f5f5f7]/[0.06]">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
