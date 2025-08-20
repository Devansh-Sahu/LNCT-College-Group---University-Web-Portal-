"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useRouter } from "next/navigation"
import AnimatedBackground from "@/components/animated-background"
import HomePage from "@/components/home-page"
import OpeningAnimation from "@/components/opening-animation"
import Footer from "@/components/footer"

const tabs = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About Us", href: "/about" },
  { id: "courses", label: "Courses", href: "/courses" },
  { id: "admissions", label: "Admissions", href: "/admissions" },
  { id: "placements", label: "Placements", href: "/placements" },
  { id: "facilities", label: "Facilities", href: "/facilities" },
  { id: "gallery", label: "Gallery", href: "/gallery" },
  { id: "contact", label: "Contact", href: "/contact" },
]

export default function LNCTWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showOpeningAnimation, setShowOpeningAnimation] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [animationComplete, setAnimationComplete] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check if user has seen animation in this session
    const hasSeenAnimation = sessionStorage.getItem("hasSeenAnimation")

    if (!hasSeenAnimation) {
      // Show opening animation for new session
      setShowOpeningAnimation(true)
      setIsLoading(false)

      // Mark as seen and hide animation after 3 seconds (reduced from 5)
      const timer = setTimeout(() => {
        sessionStorage.setItem("hasSeenAnimation", "true")
        setAnimationComplete(true)

        // Faster transition
        setTimeout(() => {
          setShowOpeningAnimation(false)
        }, 50)
      }, 3000)

      return () => clearTimeout(timer)
    } else {
      // Skip animation for returning users in same session
      setShowOpeningAnimation(false)
      setIsLoading(false)
      setAnimationComplete(true)
    }
  }, [])

  const handleNavigation = (href: string) => {
    setIsMenuOpen(false)
    router.push(href)
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 50)
  }

  // Show loading state briefly to prevent flash
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  // Show opening animation
  if (showOpeningAnimation) {
    return <OpeningAnimation />
  }

  // Show main content with faster transition
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="main-content"
        initial={{ opacity: animationComplete ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="min-h-screen bg-slate-900 text-white overflow-hidden relative"
      >
        <AnimatedBackground />

        <div className="relative z-10">
          {/* Header */}
          <motion.nav
            initial={{ y: animationComplete ? 0 : -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-40 bg-slate-900/90 backdrop-blur-lg border-b border-orange-500/20"
          >
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-20">
                {/* Logo and College Name */}
                <motion.div
                  initial={{ opacity: animationComplete ? 1 : 0, x: animationComplete ? 0 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: animationComplete ? 0 : 0.2, duration: 0.5 }}
                  className="flex items-center space-x-3"
                >
                  <button onClick={() => handleNavigation("/")} className="flex items-center space-x-3 cursor-pointer">
                    <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg bg-white p-1">
                      <Image
                        src="/images/lnct-logo.png"
                        alt="LNCT Logo"
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex flex-col">
                      <h1 className="text-left font-bold text-white hover:text-orange-400 transition-colors duration-300">
                        LNCT Group
                      </h1>
                      <p className="text-left text-orange-400 font-medium">Excellence Since 1994</p>
                    </div>
                  </button>
                </motion.div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-1">
                  {tabs.map((tab, index) => (
                    <motion.div
                      key={tab.id}
                      initial={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: animationComplete ? 0 : 0.05 * index, duration: 0.3 }}
                    >
                      <Button
                        variant="ghost"
                        onClick={() => handleNavigation(tab.href)}
                        className="text-white/80 hover:text-orange-400 hover:bg-orange-500/10 transition-all duration-300 font-medium cursor-pointer"
                      >
                        {tab.label}
                      </Button>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile Hamburger Menu */}
                <motion.button
                  initial={{ opacity: animationComplete ? 1 : 0, x: animationComplete ? 0 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: animationComplete ? 0 : 0.3, duration: 0.5 }}
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="lg:hidden p-2 rounded-lg bg-orange-500/20 hover:bg-orange-500/30 transition-colors duration-300"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden bg-slate-900/95 backdrop-blur-lg border-t border-orange-500/20"
                >
                  <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col space-y-2">
                      {tabs.map((tab) => (
                        <Button
                          key={tab.id}
                          variant="ghost"
                          onClick={() => handleNavigation(tab.href)}
                          className="w-full justify-start text-left text-white/80 hover:text-orange-400 hover:bg-orange-500/10 cursor-pointer"
                        >
                          {tab.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>

          <main className="pt-20">
            <motion.div
              initial={{ opacity: animationComplete ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <HomePage />
              <Footer />
            </motion.div>
          </main>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
