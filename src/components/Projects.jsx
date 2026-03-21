import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  { title: 'OBPort', desc: 'Global lojistik ve liman yönetimi platformu. Uluslararası kargo takibi, rota optimizasyonu ve dijital liman operasyonları.', tags: ['Lojistik', 'Global Ticaret', 'Platform'], image: '/projects/obport.png', url: 'https://obport.com' },
  { title: 'Touriva', desc: 'Dijital turizm ekosistemi. Premium seyahat deneyimleri, otel ve tur yönetimi ile uluslararası turizm iş birlikleri.', tags: ['Turizm', 'Dijital', 'Rezervasyon'], image: '/projects/touriva.png', url: 'https://touriva.net' },
  { title: 'OBGlobal UK', desc: 'Londra merkezli uluslararası iş geliştirme ve teknoloji merkezi. Avrupa ve global pazarlara stratejik köprü.', tags: ['İş Geliştirme', 'Londra', 'Uluslararası'], image: '/projects/obglobal.png', url: 'https://obglobal.uk' },
  { title: 'OB Car Service', desc: 'VIP ve kurumsal ulaşım hizmetleri. Dijital filo yönetimi, lüks transfer çözümleri ve kurumsal lojistik.', tags: ['Kurumsal', 'Filo', 'VIP'], image: '/projects/obcarservice.png', url: 'https://obcarservice.com' },
  { title: 'OBCarat', desc: 'Değerli varlıklar ve dijital yatırım platformu. Kıymetli maden takibi, portföy analizi ve varlık yönetimi.', tags: ['Varlıklar', 'Yatırım', 'FinTech'], image: '/projects/obcarat.png', url: 'https://obcarat.com' },
  { title: 'OBMeta', desc: 'Dijital ekosistem ve ileri teknoloji platformu. Metaverse altyapı projeleri ve dijital dönüşüm çözümleri.', tags: ['Metaverse', 'Dönüşüm', 'Web3'], image: '/projects/obmeta.png', url: 'https://obmeta.com' },
]

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#AF52DE]/4 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="liquid-glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#f5f5f7]/50 font-medium inline-block mb-6">Projeler</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.02em] leading-[0.9]">
            Öne Çıkan
            <br />
            <span className="gradient-text">Çalışmalar.</span>
          </h2>
          <p className="text-[#f5f5f7]/25 text-sm mt-6 max-w-md mx-auto font-light">
            Global ekosistemimizin dijital iştirakleri.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -4 }}
              className="liquid-glass-card rounded-2xl overflow-hidden group block"
            >
              <div className="h-40 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="liquid-glass rounded-full px-5 py-2 flex items-center gap-2 text-[#f5f5f7] text-xs font-medium">
                    <FaExternalLinkAlt size={10} />
                    Ziyaret Et
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-bold text-[#f5f5f7] mb-2 group-hover:text-[#007AFF] transition-colors">{project.title}</h3>
                <p className="text-[#f5f5f7]/30 text-xs leading-relaxed mb-3">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full text-[9px] font-medium bg-[#f5f5f7]/[0.04] text-[#f5f5f7]/25 border border-[#f5f5f7]/[0.06]">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
