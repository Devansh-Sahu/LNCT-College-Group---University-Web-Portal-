"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useRouter } from "next/navigation"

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

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()

  const handleNavigation = (href: string) => {
    setIsMenuOpen(false)
    router.push(href)
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40 bg-slate-900/90 backdrop-blur-lg border-b border-orange-500/20"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo and College Name */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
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
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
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
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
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
            transition={{ duration: 0.3 }}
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
  )
}
