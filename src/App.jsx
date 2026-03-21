import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import VisionLeadership from './components/VisionLeadership'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import ParticleBackground from './components/ParticleBackground'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import Footer from './components/Footer'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <CustomCursor />
          <ParticleBackground />
          <Navbar />
          <main>
            <Hero />
            <About />
            <VisionLeadership />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </>
  )
}

export default App
