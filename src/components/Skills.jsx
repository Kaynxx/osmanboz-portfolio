import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  SiReact, SiNextdotjs, SiVuedotjs, SiTypescript, SiJavascript,
  SiNodedotjs, SiPython, SiGo, SiDocker, SiKubernetes,
  SiPostgresql, SiMongodb, SiRedis, SiTailwindcss,
  SiFigma, SiGit, SiAmazonwebservices, SiFirebase
} from 'react-icons/si'

const skillCategories = [
  {
    title: 'Frontend',
    color: 'from-indigo-500 to-cyan-400',
    skills: [
      { name: 'React', icon: SiReact, level: 95 },
      { name: 'Next.js', icon: SiNextdotjs, level: 90 },
      { name: 'Vue.js', icon: SiVuedotjs, level: 80 },
      { name: 'TypeScript', icon: SiTypescript, level: 92 },
      { name: 'JavaScript', icon: SiJavascript, level: 97 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 94 },
    ],
  },
  {
    title: 'Backend',
    color: 'from-violet-500 to-indigo-500',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 93 },
      { name: 'Python', icon: SiPython, level: 85 },
      { name: 'Go', icon: SiGo, level: 70 },
      { name: 'PostgreSQL', icon: SiPostgresql, level: 88 },
      { name: 'MongoDB', icon: SiMongodb, level: 86 },
      { name: 'Redis', icon: SiRedis, level: 78 },
    ],
  },
  {
    title: 'DevOps & Araçlar',
    color: 'from-cyan-400 to-emerald-400',
    skills: [
      { name: 'Docker', icon: SiDocker, level: 82 },
      { name: 'Kubernetes', icon: SiKubernetes, level: 65 },
      { name: 'AWS', icon: SiAmazonwebservices, level: 75 },
      { name: 'Firebase', icon: SiFirebase, level: 88 },
      { name: 'Git', icon: SiGit, level: 95 },
      { name: 'Figma', icon: SiFigma, level: 80 },
    ],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="relative py-32 px-6">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 font-mono text-sm mb-3">{'// 02. Yetenekler'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Teknoloji <span className="gradient-text">Yığınım</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIdx * 0.15 }}
              className="glass rounded-2xl p-6 gradient-border hover:bg-white/[0.06] transition-all duration-300"
            >
              <h3 className={`text-lg font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: catIdx * 0.15 + i * 0.08 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <skill.icon className="text-lg text-white/50" />
                        <span className="text-sm font-medium text-white/80">{skill.name}</span>
                      </div>
                      <span className="text-xs font-mono text-white/30">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.2, delay: catIdx * 0.15 + i * 0.08, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
