import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const pillars = [
  { num: '01', title: 'Yapay Zeka Dönüşümü', desc: 'Yapay zeka çözümlerini iş süreçlerine entegre ederek operasyonel verimliliği artırıyor, karar alma mekanizmalarını akıllı sistemlerle güçlendiriyor.', color: '#007AFF' },
  { num: '02', title: 'Ölçeklenebilir Sistemler', desc: 'Veri merkezi altyapısından bulut mimarisine uzanan ölçeklenebilir dijital altyapılar kurarak şirketlerin büyüme hızını teknolojik kapasite kaygısından bağımsız kılıyor.', color: '#5856D6' },
  { num: '03', title: 'Küresel İnovasyon', desc: '35\'ten fazla ülkedeki stratejik iş birlikleriyle uluslararası kapasiteyi yerel uzmanlıkla harmanlayarak küresel inovasyon modelleri inşa ediyor.', color: '#34C759' },
  { num: '04', title: 'İleri Veri Güvenliği', desc: 'Kurumsal ve kritik altyapı verilerinin korunmasını en üst öncelik olarak benimseyerek uluslararası standartlarda güvenlik protokolleri tasarlıyor.', color: '#AF52DE' },
]

export default function VisionLeadership() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[#5856D6]/4 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="liquid-glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#f5f5f7]/50 font-medium inline-block mb-6">Vizyon & Liderlik</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.02em] leading-[0.9]">
            Geleceği
            <br />
            <span className="gradient-text">Şekillendirmek.</span>
          </h2>
        </motion.div>

        {/* Vision text in liquid glass */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="liquid-glass-light rounded-3xl p-8 md:p-12 mb-12 text-center max-w-3xl mx-auto"
        >
          <p className="text-[#f5f5f7]/50 text-base md:text-lg leading-[1.9] font-light">
            Teknoloji, büyüme potansiyeli barındıran her sektörü kökten yeniden tanımlama
            kapasitesine sahiptir. Liderlik anlayışım, kısa vadeli kazanımlar yerine stratejik
            vizyon üzerine inşa edilmiştir. Her teknoloji kararı, şirketin gelecek on yılına
            katkı sağlamalıdır.
          </p>
        </motion.div>

        {/* Strategy pillars — liquid glass grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
              whileHover={{ y: -3 }}
              className="liquid-glass-card rounded-2xl p-7 group"
            >
              {/* Colored accent dot */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: pillar.color, opacity: 0.6 }} />
                <span className="text-[#f5f5f7]/15 font-mono text-xs">{pillar.num}</span>
              </div>
              <h3 className="text-base font-bold text-[#f5f5f7] mb-3 group-hover:text-[#007AFF] transition-colors duration-300">
                {pillar.title}
              </h3>
              <p className="text-[#f5f5f7]/30 text-sm leading-[1.8]">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
