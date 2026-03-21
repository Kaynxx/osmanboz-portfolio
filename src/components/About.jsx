import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ecosystemLinks = [
  { name: 'OBPort', url: 'https://obport.com', desc: 'Global Liman & Lojistik' },
  { name: 'Touriva', url: 'https://touriva.net', desc: 'Dijital Turizm Platformu' },
  { name: 'OBGlobal UK', url: 'https://obglobal.uk', desc: 'İngiltere Merkezi' },
  { name: 'OB Car Service', url: 'https://obcarservice.com', desc: 'Kurumsal Ulaşım' },
  { name: 'OBCarat', url: 'https://obcarat.com', desc: 'Değerli Varlıklar' },
  { name: 'OBMeta', url: 'https://obmeta.com', desc: 'Dijital Ekosistem' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="about" className="relative py-32 px-6">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#007AFF]/4 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="liquid-glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#f5f5f7]/50 font-medium inline-block mb-6">Hakkımda</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.02em] leading-[0.9]">
            Küresel Teknolojiyi
            <br />
            <span className="gradient-text">İnşa Etmek.</span>
          </h2>
        </motion.div>

        {/* Story in liquid glass cards */}
        <div className="space-y-4 mb-20">
          {[
            { num: '01', title: 'Kökenler', text: 'Kariyerinin ilk evresini Türkiye\'nin dinamik turizm sektöründe geçiren Boz, bu dönemde operasyonel mükemmeliyeti, müşteri ilişkilerinin inceliklerini ve büyük ölçekli iş yönetimini bizzat sahada öğrendi.' },
            { num: '02', title: 'Londra', text: 'Uluslararası iş dünyasının gerçek dokusunu deneyimlemek ve global bir vizyon inşa etmek amacıyla Londra\'yı seçen Boz, burada farklı kültürler ve iş sistemleriyle iç içe geçerek dünya ölçeğinde düşünme kapasitesini genişletti.' },
            { num: '03', title: 'Global Vizyon', text: '2012\'de Türkiye\'ye dönen Boz, yönünü kararlılıkla teknoloji sektörüne çevirdi. Bugün yönettiği yapı; lojistikten değerli varlık teknolojilerine, dijital turizmden meta-evren altyapı projelerine uzanan geniş bir coğrafyayı kapsamaktadır.' },
          ].map((block, i) => (
            <motion.div
              key={block.num}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              className="liquid-glass-card rounded-2xl p-6 md:p-8"
            >
              <div className="grid md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-3 flex items-center gap-3">
                  <span className="text-[#007AFF]/20 font-mono text-4xl font-black">{block.num}</span>
                  <span className="text-[#f5f5f7] font-semibold text-sm">{block.title}</span>
                </div>
                <div className="md:col-span-9">
                  <p className="text-[#f5f5f7]/40 text-sm leading-[1.9]">{block.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ecosystem in liquid glass */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="liquid-glass-light rounded-3xl p-8 md:p-10"
        >
          <div className="text-center mb-8">
            <span className="text-[#007AFF] font-mono text-xs tracking-[0.2em] uppercase block mb-2">Dijital İştirakler</span>
            <h3 className="text-2xl md:text-3xl font-black">
              Global <span className="gradient-text">Ekosistem</span>
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ecosystemLinks.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.55 + i * 0.06 }}
                whileHover={{ y: -2, scale: 1.01 }}
                className="liquid-glass-card rounded-xl p-4 flex items-center justify-between group"
              >
                <div>
                  <span className="font-semibold text-[#f5f5f7] text-sm group-hover:text-[#007AFF] transition-colors">{item.name}</span>
                  <span className="text-[#f5f5f7]/25 text-xs block mt-0.5">{item.desc}</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-[#f5f5f7]/15 group-hover:text-[#007AFF] transition-colors flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15M19.5 4.5H8.25M19.5 4.5v11.25" />
                </svg>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
