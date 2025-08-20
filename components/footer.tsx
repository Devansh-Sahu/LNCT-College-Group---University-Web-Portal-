"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Admissions", href: "/admissions" },
    { name: "Placements", href: "/placements" },
    { name: "Facilities", href: "/facilities" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ]

  const importantLinks = [
    { name: "NAAC Accreditation", href: "#" },
    { name: "NBA Approval", href: "#" },
    { name: "AICTE Approval", href: "#" },
    { name: "UGC Recognition", href: "#" },
    { name: "Anti-Ragging Policy", href: "#" },
    { name: "Grievance Redressal", href: "#" },
    { name: "RTI Information", href: "#" },
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/lnctgroup" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/lnctgroup" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/lnctgroup" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/lnctgroup" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/lnctgroup" },
  ]

  return (
    <footer className="bg-slate-800/50 backdrop-blur-lg border-t border-orange-500/20 mt-20">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* LNCT Group Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg bg-white p-1">
                <Image
                  src="/images/lnct-logo.png"
                  alt="LNCT Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">LNCT Group</h3>
                <p className="text-orange-400 text-sm">Excellence Since 1994</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Leading engineering education in Central India with cutting-edge technology, world-class infrastructure,
              and industry-aligned curriculum preparing students for global careers.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin className="w-4 h-4 text-orange-400" />
                <span className="text-sm">Kalchuri Nagar, Raisen Road, Bhopal, MP - 462022</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="w-4 h-4 text-orange-400" />
                <span className="text-sm">+91-755-2740800</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="w-4 h-4 text-orange-400" />
                <span className="text-sm">info@lnct.ac.in</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold text-white mb-6 border-b border-orange-500/30 pb-2">Quick Links</h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <Link key={index} href={link.href}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start p-0 h-auto text-gray-300 hover:text-orange-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Button>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Important Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold text-white mb-6 border-b border-orange-500/30 pb-2">Important Links</h4>
            <div className="space-y-3">
              {importantLinks.map((link, index) => (
                <Link key={index} href={link.href}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start p-0 h-auto text-gray-300 hover:text-orange-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Button>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold text-white mb-6 border-b border-orange-500/30 pb-2">Connect With Us</h4>
            <div className="space-y-4">
              <div>
                <h5 className="text-white font-semibold mb-2">Follow Us</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon
                    return (
                      <Link key={index} href={social.href} target="_blank" rel="noopener noreferrer">
                        <Button
                          size="sm"
                          className="bg-orange-500/20 hover:bg-orange-500 text-orange-400 hover:text-white transition-all duration-300"
                        >
                          <Icon className="w-4 h-4" />
                        </Button>
                      </Link>
                    )
                  })}
                </div>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-2">Office Hours</h5>
                <div className="text-gray-300 text-sm space-y-1">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 2:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="border-t border-orange-500/20 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-300 text-sm">
                © {new Date().getFullYear()} LNCT Group of Colleges. All rights reserved.
              </p>
              <p className="text-gray-400 text-xs mt-1">
                Established in 1994 | NAAC A+ Accredited | NBA Approved | AICTE Approved | UGC Recognized
              </p>
            </div>
            <div className="flex space-x-6 text-xs text-gray-400">
              <Link href="#" className="hover:text-orange-400 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-orange-400 transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-orange-400 transition-colors duration-300">
                Disclaimer
              </Link>
              <Link href="#" className="hover:text-orange-400 transition-colors duration-300">
                Sitemap
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
