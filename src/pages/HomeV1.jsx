// Previous version of the homepage, kept as it was. Served at /v1.
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Layout from '../components/Layout'
import GlassNavBar from '../components/GlassNavBar'
import HeroSection from '../components/HeroSection'
import CaseStudiesSection from '../components/CaseStudiesSection'
import PlaygroundSection from '../components/PlaygroundSection'
import AboutSection from '../components/AboutSection'
import RecommendationsSection from '../components/RecommendationsSection'
import Footer from '../components/Footer'
import LiquidGlassFilter from '../components/LiquidGlassFilter'
import CustomCursor from '../components/CustomCursor'
const logoImg = '/logo.png'

function FloatingLogo() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setShow(window.scrollY > window.innerHeight * 0.8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href="#home"
      onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
      className="fixed top-6 left-6 z-50 transition-all duration-500"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0)' : 'translateY(-10px)',
        pointerEvents: show ? 'auto' : 'none',
      }}
    >
      <img src={logoImg} alt="Logo" className="w-14 h-14 object-contain" />
    </a>
  )
}

export default function HomeV1() {
  const navigate = useNavigate()
  const location = useLocation()

  // Scroll to hash target on mount / hash change
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      // Wait a tick so sections have rendered
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location])

  return (
    <Layout>
      <LiquidGlassFilter />
      <CustomCursor />
      <FloatingLogo />
      <GlassNavBar />
      <HeroSection />
      <CaseStudiesSection
        onOpenTelus={() => navigate('/case-study/telus')}
        onOpenViewer={() => navigate('/case-study/viewer')}
        onOpenSonaphi={() => navigate('/case-study/sonaphi')}
        onOpenSpaces={() => navigate('/case-study/spaces')}
      />
      <RecommendationsSection />
      <PlaygroundSection />
      <AboutSection />
      <Footer />
    </Layout>
  )
}
