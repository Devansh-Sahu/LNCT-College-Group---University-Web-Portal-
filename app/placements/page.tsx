"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Award, Users, Building, Star, Download } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"
import Navigation from "@/components/navigation"
import Image from "next/image"
import Footer from "@/components/footer"

export default function PlacementsPage() {
  const companies = [
    { name: "TCS", logo: "/company-logos/tcs.png", packages: "₹3.5-7.2 LPA" },
    { name: "Infosys", logo: "/company-logos/infosys.png", packages: "₹3.2-6.8 LPA" },
    { name: "Amazon", logo: "/company-logos/amazon.png", packages: "₹15-112 LPA" },
    { name: "Microsoft", logo: "/company-logos/microsoft.png", packages: "₹12-45 LPA" },
    { name: "Google", logo: "/company-logos/google.png", packages: "₹18-65 LPA" },
    { name: "Accenture", logo: "/company-logos/accenture.png", packages: "₹4.2-9.5 LPA" },
  ]

  const stats = [
    { icon: TrendingUp, label: "Placement Rate", value: "95%", color: "text-green-400" },
    { icon: Award, label: "Highest Package", value: "₹1.12 Cr", color: "text-yellow-400" },
    { icon: Users, label: "Students Placed", value: "2,500+", color: "text-blue-400" },
    { icon: Building, label: "Partner Companies", value: "500+", color: "text-purple-400" },
  ]

  const topPlacements = [
    {
      name: "Rahul Sharma",
      company: "Amazon",
      package: "₹1.12 Cr",
      role: "Software Development Engineer",
      logo: "/company-logos/amazon.png",
    },
    {
      name: "Priya Patel",
      company: "Microsoft",
      package: "₹45 LPA",
      role: "Product Manager",
      logo: "/company-logos/microsoft.png",
    },
    {
      name: "Amit Kumar",
      company: "Google",
      package: "₹65 LPA",
      role: "Data Scientist",
      logo: "/company-logos/google.png",
    },
    {
      name: "Sneha Gupta",
      company: "Goldman Sachs",
      package: "₹38 LPA",
      role: "Quantitative Analyst",
      logo: "/company-logos/goldman-sachs.png",
    },
  ]

  const handleDownload = (fileName: string) => {
    const link = document.createElement("a")
    link.href = `/documents/${fileName}`
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white relative">
      <AnimatedBackground />
      <Navigation />

      <div className="pt-20 relative z-10">
        <div className="container mx-auto px-4 py-20">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Placements</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Connecting talent with opportunity - Our students secure positions at leading global companies
            </p>
          </motion.div>

          {/* Highlight Banner */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-slate-800/50 backdrop-blur-lg border border-orange-500/30 overflow-hidden relative">
              <CardContent className="p-12 text-center relative z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                >
                  <Star className="w-16 h-16 text-orange-400 mx-auto mb-4" />
                </motion.div>
                <h2 className="text-4xl font-bold text-white mb-4">Record Breaking Achievement</h2>
                <p className="text-2xl text-orange-300 mb-2">
                  Highest Package: <span className="font-bold">₹1.12 Crore</span>
                </p>
                <p className="text-lg text-gray-300">Secured by our Computer Science student at Amazon</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <Icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                      <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                      <p className="text-gray-300">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Top Placements */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-orange-500 pl-4">
              Top Placements 2024
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {topPlacements.map((placement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-6">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-lg overflow-hidden bg-white p-2">
                          <Image
                            src={placement.logo || "/placeholder.svg"}
                            alt={`${placement.company} logo`}
                            width={48}
                            height={48}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{placement.name}</h3>
                        <p className="text-orange-300 font-semibold mb-1">{placement.company}</p>
                        <p className="text-green-400 font-bold text-lg mb-2">{placement.package}</p>
                        <p className="text-gray-300 text-sm">{placement.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Partner Companies */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-orange-500 pl-4">
              Our Recruitment Partners
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {companies.map((company, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-4 text-center">
                      <div className="w-full h-16 bg-white rounded-lg flex items-center justify-center mb-3 p-2">
                        <Image
                          src={company.logo || "/placeholder.svg"}
                          alt={`${company.name} logo`}
                          width={64}
                          height={32}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <p className="text-orange-300 text-sm font-semibold">{company.packages}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-slate-800/50 backdrop-blur-lg border border-orange-500/30">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Launch Your Career?</h2>
                <p className="text-gray-300 mb-8 text-lg">
                  Join our placement program and get placed in top companies with attractive packages
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg">
                    Register for Placements
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleDownload("LNCT-Placement-Statistics.pdf")}
                    className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-3 text-lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    View Placement Statistics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
